import { useEffect, useRef, useState } from "react";
import { Chess } from "chess.js";
import GameBoard from "./GameBoard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { saveGame } from "../services/games.js";

const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 20 };

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  return String(Math.floor(safeSeconds / 60)).padStart(2, "0") + ":" + String(safeSeconds % 60).padStart(2, "0");
}

function chooseComputerMove(game) {
  const candidates = game.moves({ verbose: true });
  let bestScore = -Infinity;
  let bestMoves = [];

  candidates.forEach((candidate) => {
    game.move({ from: candidate.from, to: candidate.to, promotion: candidate.promotion || "q" });
    let score = 0;
    if (candidate.captured) score += PIECE_VALUES[candidate.captured] || 0;
    if (candidate.promotion) score += 8;
    if (game.isCheckmate()) score += 100;
    else if (game.isCheck()) score += 0.5;
    const fileIndex = candidate.to.charCodeAt(0) - 97;
    const rankIndex = Number(candidate.to[1]) - 1;
    const centerDistance = Math.abs(3.5 - fileIndex) + Math.abs(3.5 - rankIndex);
    score += Math.max(0, 7 - centerDistance) * 0.03;
    game.undo();

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [candidate];
    } else if (score === bestScore) {
      bestMoves.push(candidate);
    }
  });

  return bestMoves.length ? bestMoves[Math.floor(Math.random() * bestMoves.length)] : null;
}

function GameSection() {
  const { user } = useAuth();
  const savedGameRef = useRef(false);
  const startedAtRef = useRef(null);
  const [saveFeedback, setSaveFeedback] = useState("");
  const [game] = useState(() => new Chess());
  const [version, setVersion] = useState(0);
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [boardFlipped, setBoardFlipped] = useState(false);
  const [opponent, setOpponent] = useState("local");
  const [selectedMode, setSelectedMode] = useState("rapid");
  const [minutesPerSide, setMinutesPerSide] = useState(10);
  const [remaining, setRemaining] = useState({ w: 600, b: 600 });
  const [clockStarted, setClockStarted] = useState(false);
  const [computerThinking, setComputerThinking] = useState(false);
  const [timeoutWinner, setTimeoutWinner] = useState(null);
  const [notice, setNotice] = useState("Selecione uma peça para começar. O relógio inicia após a primeira jogada.");

  const finished = Boolean(timeoutWinner) || game.isGameOver();
  const computerTurn = opponent === "computer" && game.turn() === "b";
  const history = game.history();
  const verboseHistory = game.history({ verbose: true });
  const lastMove = verboseHistory.length ? verboseHistory[verboseHistory.length - 1] : null;

  function refresh() {
    setVersion((value) => value + 1);
  }

  function resetGame(nextMinutes = minutesPerSide) {
    game.reset();
    savedGameRef.current = false;
    startedAtRef.current = null;
    setSaveFeedback("");
    setSelectedSquare(null);
    setLegalMoves([]);
    setRemaining({ w: nextMinutes * 60, b: nextMinutes * 60 });
    setClockStarted(false);
    setComputerThinking(false);
    setTimeoutWinner(null);
    setNotice("Selecione uma peça para começar. O relógio inicia após a primeira jogada.");
    refresh();
  }

  function makeMove(from, to) {
    try {
      const move = game.move({ from, to, promotion: "q" });
      if (!move) return;
      setSelectedSquare(null);
      setLegalMoves([]);
      if (!clockStarted) startedAtRef.current = Date.now();
      setClockStarted(true);
      setNotice("Jogada realizada. A partida continua.");
      refresh();
    } catch {
      setSelectedSquare(null);
      setLegalMoves([]);
      setNotice("Movimento inválido. Escolha uma casa destacada.");
      refresh();
    }
  }

  function handleSquareClick(squareName) {
    if (finished || computerThinking || computerTurn) return;
    const clickedPiece = game.get(squareName);
    const destinationMove = legalMoves.find((move) => move.to === squareName);

    if (selectedSquare && destinationMove) {
      makeMove(selectedSquare, squareName);
      return;
    }
    if (clickedPiece && clickedPiece.color === game.turn()) {
      setSelectedSquare(squareName);
      setLegalMoves(game.moves({ square: squareName, verbose: true }));
      setNotice("Peça selecionada. Escolha uma das casas destacadas.");
      return;
    }
    setSelectedSquare(null);
    setLegalMoves([]);
    setNotice("Selecione uma peça da sua cor.");
  }

  function undoMove() {
    if (timeoutWinner) {
      setNotice("O tempo acabou. Inicie uma nova partida para jogar novamente.");
      return;
    }
    setComputerThinking(false);
    const undoCount = opponent === "computer" ? 2 : 1;
    let undone = false;
    for (let index = 0; index < undoCount; index += 1) {
      if (game.undo()) undone = true;
    }
    if (!undone) {
      setNotice("Ainda não há jogadas para desfazer.");
      return;
    }
    setSelectedSquare(null);
    setLegalMoves([]);
    setNotice("Última jogada desfeita.");
    refresh();
  }

  function exportPGN() {
    if (history.length === 0) {
      setNotice("Faça pelo menos uma jogada antes de exportar a partida.");
      return;
    }
    game.setHeader("Event", "Chess Up");
    game.setHeader("White", opponent === "computer" ? "Jogador" : "Jogador 1");
    game.setHeader("Black", opponent === "computer" ? "Computador Chess Up" : "Jogador 2");
    game.setHeader("TimeControl", String(minutesPerSide * 60));
    const blob = new Blob([game.pgn()], { type: "application/x-chess-pgn;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "chess-up-partida.pgn";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  useEffect(() => {
    if (!clockStarted || finished) return undefined;
    const interval = window.setInterval(() => {
      const activeColor = game.turn();
      setRemaining((current) => ({
        ...current,
        [activeColor]: Math.max(0, current[activeColor] - 1)
      }));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [clockStarted, finished, version, game]);

  useEffect(() => {
    if (!clockStarted || finished) return;
    if (remaining[game.turn()] <= 0) {
      setTimeoutWinner(game.turn() === "w" ? "b" : "w");
    }
  }, [clockStarted, finished, remaining, game]);

  useEffect(() => {
    if (opponent !== "computer" || game.turn() !== "b" || finished) {
      setComputerThinking(false);
      return undefined;
    }
    setComputerThinking(true);
    const timeout = window.setTimeout(() => {
      const candidate = chooseComputerMove(game);
      if (candidate) {
        game.move({ from: candidate.from, to: candidate.to, promotion: candidate.promotion || "q" });
        setNotice("O computador realizou uma jogada.");
      }
      setComputerThinking(false);
      refresh();
    }, 450);
    return () => window.clearTimeout(timeout);
  }, [opponent, version, finished, game]);

  useEffect(() => {
    if (!finished) return;

    if (!user) {
      setSaveFeedback("Entre na sua conta para salvar esta partida no seu histórico.");
      return;
    }

    if (savedGameRef.current) return;
    savedGameRef.current = true;
    setSaveFeedback("Salvando partida no seu histórico...");

    const winner = timeoutWinner || (game.isCheckmate()
      ? (game.turn() === "w" ? "b" : "w")
      : null);
    const result = winner === "w" ? "white_win" : winner === "b" ? "black_win" : "draw";
    const termination = timeoutWinner
      ? "timeout"
      : game.isCheckmate()
        ? "checkmate"
        : game.isStalemate()
          ? "stalemate"
          : "draw";
    const finishedAt = new Date().toISOString();
    const startedAt = new Date(startedAtRef.current ?? Date.now()).toISOString();
    const moves = game.history();

    saveGame({
      user_id: user.id,
      opponent_type: opponent,
      time_control: selectedMode,
      result,
      termination,
      pgn: game.pgn(),
      moves,
      move_count: moves.length,
      duration_seconds: Math.max(0, Math.floor((Date.now() - (startedAtRef.current ?? Date.now())) / 1000)),
      started_at: startedAt,
      finished_at: finishedAt
    })
      .then(() => setSaveFeedback("Partida salva no seu histórico pessoal."))
      .catch((error) => {
        console.error("Erro ao salvar partida:", error);
        savedGameRef.current = false;
        setSaveFeedback("Não foi possível salvar. Confira se a tabela games foi criada no Supabase.");
      });
  }, [finished, user, timeoutWinner, game, opponent, selectedMode, version]);

  let statusMessage = notice;
  let badgeText = "Pronto para jogar";
  if (timeoutWinner) {
    statusMessage = "Tempo esgotado! Vitória das " + (timeoutWinner === "w" ? "brancas" : "pretas") + ".";
    badgeText = "Tempo esgotado";
  } else if (game.isCheckmate()) {
    statusMessage = "Xeque-mate! Vitória das " + (game.turn() === "w" ? "pretas" : "brancas") + ".";
    badgeText = "Xeque-mate";
  } else if (game.isStalemate()) {
    statusMessage = "Empate por afogamento.";
    badgeText = "Empate";
  } else if (game.isDraw()) {
    statusMessage = "A partida terminou empatada.";
    badgeText = "Empate";
  } else if (computerThinking) {
    statusMessage = "O computador está pensando...";
    badgeText = "Computador pensando";
  } else if (game.isCheck()) {
    statusMessage = "Xeque! " + (game.turn() === "w" ? "As brancas" : "As pretas") + " precisam proteger o rei.";
    badgeText = "Xeque";
  } else if (game.turn() === "w") {
    statusMessage = "Vez das brancas. Selecione uma peça para ver os movimentos possíveis.";
    badgeText = clockStarted ? "Em andamento" : "Pronto para jogar";
  } else {
    statusMessage = "Vez das pretas. Selecione uma peça e uma casa de destino.";
    badgeText = "Em andamento";
  }

  const blackName = opponent === "computer" ? "Computador" : "Jogador 2";
  const whiteName = opponent === "computer" ? "Você" : "Jogador 1";

  return (
    <section className="content-section container" id="tabuleiro">
      <div className="section-heading">
        <span className="section-label">Área de jogo</span>
        <h2>Jogue uma partida de xadrez</h2>
        <p>Selecione uma peça para ver os movimentos legais. Jogue localmente com outra pessoa ou contra o computador em nível básico.</p>
      </div>
      <div className="game-layout">
        <article className="panel board-panel">
          <div className="panel-heading">
            <div><span className="section-label">PARTIDA LOCAL</span><h2>Partida de xadrez</h2></div>
            <span className={"status-badge" + (finished ? " is-finished" : "")}>{badgeText}</span>
          </div>
          <div className={"player-bar" + (game.turn() === "b" && !finished ? " active-player" : "")}>
            <span className="player-label"><span aria-hidden="true">♚</span><span>{blackName} · Pretas</span></span>
            <strong className={"clock" + (remaining.b <= 30 ? " clock-low" : "")}>{formatTime(remaining.b)}</strong>
          </div>
          <GameBoard game={game} selectedSquare={selectedSquare} legalMoves={legalMoves}
            lastMove={lastMove} boardFlipped={boardFlipped}
            disabled={finished || computerThinking || computerTurn} onSquareClick={handleSquareClick} />
          <div className={"player-bar" + (game.turn() === "w" && !finished ? " active-player" : "")}>
            <span className="player-label"><span aria-hidden="true">♔</span><span>{whiteName} · Brancas</span></span>
            <strong className={"clock" + (remaining.w <= 30 ? " clock-low" : "")}>{formatTime(remaining.w)}</strong>
          </div>
          <p className="board-note" aria-live="polite">{statusMessage}</p>
          <div className="game-actions">
            <button className="button button-secondary" type="button" onClick={undoMove} disabled={history.length === 0 || Boolean(timeoutWinner) || game.isGameOver()}>Desfazer jogada</button>
            <button className="button button-secondary" type="button" onClick={() => setBoardFlipped((value) => !value)}>Virar tabuleiro</button>
            <button className="button button-outline" type="button" onClick={exportPGN}>Exportar PGN</button>
            <button className="button button-primary" type="button" onClick={() => resetGame()}>Nova partida</button>
          </div>
          <div className="move-history">
            <h3>Histórico de movimentos</h3>
            <ol className="move-list">
              {history.length === 0
                ? <li className="move-pair muted-item" style={{ gridColumn: "1 / -1" }}>Nenhuma jogada realizada.</li>
                : Array.from({ length: Math.ceil(history.length / 2) }, (_, index) => (
                    <li className="move-pair" key={index}>
                      <span className="move-number">{index + 1}.</span>
                      <span>{history[index * 2]}</span>
                      <span>{history[index * 2 + 1] || "…"}</span>
                    </li>
                  ))}
            </ol>
          </div>
        </article>
        <aside className="game-options">
          <article className="panel play-card">
            <span className="section-label">MODOS DE JOGO</span>
            <h2>Escolha seu ritmo</h2>
            <div className="mode-select">
              <button className={"mode-option" + (selectedMode === "rapid" ? " is-selected" : "")} type="button" aria-pressed={selectedMode === "rapid"} onClick={() => { setSelectedMode("rapid"); setMinutesPerSide(10); resetGame(10); }}><strong>Rápida</strong><small>10 minutos</small></button>
              <button className={"mode-option" + (selectedMode === "blitz" ? " is-selected" : "")} type="button" aria-pressed={selectedMode === "blitz"} onClick={() => { setSelectedMode("blitz"); setMinutesPerSide(5); resetGame(5); }}><strong>Blitz</strong><small>5 minutos</small></button>
              <button className={"mode-option" + (selectedMode === "bullet" ? " is-selected" : "")} type="button" aria-pressed={selectedMode === "bullet"} onClick={() => { setSelectedMode("bullet"); setMinutesPerSide(1); resetGame(1); }}><strong>Bullet</strong><small>1 minuto</small></button>
            </div>
            <div className="demo-note">Escolher outro ritmo inicia uma nova partida e reinicia os relógios.</div>
            <h3>Formato de partida</h3>
            <div className="opponent-select">
              <button className={"opponent-option" + (opponent === "local" ? " is-selected" : "")} type="button" aria-pressed={opponent === "local"} onClick={() => { setOpponent("local"); resetGame(); }}>Dois jogadores</button>
              <button className={"opponent-option" + (opponent === "computer" ? " is-selected" : "")} type="button" aria-pressed={opponent === "computer"} onClick={() => { setOpponent("computer"); resetGame(); }}>Contra computador</button>
            </div>
            <p className="small-note">O computador usa uma estratégia básica e não há partidas on-line. Partidas concluídas são salvas na sua conta quando você está conectado; sem login, ou antes de concluir, a partida não fica registrada.</p>
          </article>
          <article className="panel stats-panel">
            <h3>Seu histórico pessoal</h3>
            {user ? (
              <>
                <p className="small-note">Conectado como <strong>{user.email}</strong>.</p>
                <p className="small-note">As partidas concluídas são salvas automaticamente e aparecem na seção Partidas.</p>
              </>
            ) : (
              <>
                <p className="small-note">Entre na sua conta para salvar as partidas e acompanhar seu histórico.</p>
                <a className="button button-primary button-full" href="#conta">Entrar ou criar conta</a>
              </>
            )}
            {saveFeedback && <p className="auth-feedback success" role="status">{saveFeedback}</p>}
          </article>
        </aside>
      </div>
    </section>
  );
}

export default GameSection;