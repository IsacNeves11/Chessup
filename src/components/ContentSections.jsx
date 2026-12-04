import { useEffect, useState } from "react";
import FeatureCard from "./FeatureCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { getMyGames } from "../services/games.js";

const challenges = [
  {
    id: "mate",
    icon: "♛",
    iconClass: "icon-blue",
    level: "Iniciante",
    title: "Entenda o xeque-mate",
    description: "Aprenda o que acontece quando o rei não tem nenhuma defesa legal.",
    question: "O que define um xeque-mate?",
    options: [
      "O rei está em xeque e não existe nenhuma defesa legal.",
      "O rei pode ser capturado na próxima jogada.",
      "Todas as peças de uma cor foram capturadas."
    ],
    answer: 0,
    explanation: "No xeque-mate, o rei está ameaçado e o jogador não pode escapar do ataque com nenhum lance legal."
  },
  {
    id: "fork",
    icon: "♞",
    iconClass: "icon-green",
    level: "Intermediário",
    title: "Garfo de cavalo",
    description: "Descubra como o cavalo pode criar ameaças contra mais de uma peça.",
    question: "O que é um garfo de cavalo?",
    options: [
      "Um movimento que protege duas casas vazias.",
      "Um lance que ameaça duas ou mais peças ao mesmo tempo.",
      "Uma jogada em que o cavalo fica preso no canto."
    ],
    answer: 1,
    explanation: "O garfo acontece quando uma peça, como o cavalo, ataca dois ou mais alvos ao mesmo tempo."
  },
  {
    id: "protect",
    icon: "♜",
    iconClass: "icon-gold",
    level: "Estratégia",
    title: "Proteja suas peças",
    description: "Treine o hábito de observar ameaças antes de fazer uma jogada.",
    question: "Antes de mover uma peça, o que é importante conferir?",
    options: [
      "Se a peça vai ficar sem proteção ou entrar em uma casa atacada.",
      "Se o movimento parece mais rápido que o do adversário.",
      "Se a peça vai ficar mais perto da borda do tabuleiro."
    ],
    answer: 0,
    explanation: "Antes de jogar, observe as ameaças do adversário e confira se a peça ficará protegida depois do movimento."
  }
];

const pieces = [
  { icon: "♔", iconClass: "icon-blue", title: "Rei", description: "Move-se uma casa em qualquer direção. Não pode ficar em xeque." },
  { icon: "♕", iconClass: "icon-green", title: "Dama", description: "Move-se na horizontal, vertical ou diagonal, sem saltar peças." },
  { icon: "♖", iconClass: "icon-gold", title: "Torre", description: "Move-se em linha reta na horizontal ou vertical." },
  { icon: "♗", iconClass: "icon-blue", title: "Bispo", description: "Move-se pelas diagonais do tabuleiro." },
  { icon: "♘", iconClass: "icon-green", title: "Cavalo", description: "Move-se em formato de L e pode saltar sobre outras peças." },
  { icon: "♙", iconClass: "icon-gold", title: "Peão", description: "Avança para frente e captura na diagonal." }
];

export function ChallengesSection() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedAnswers, setCheckedAnswers] = useState({});

  function checkAnswer(id) {
    setCheckedAnswers((current) => ({ ...current, [id]: true }));
  }

  function retry(id) {
    setSelectedAnswers((current) => ({ ...current, [id]: "" }));
    setCheckedAnswers((current) => ({ ...current, [id]: false }));
  }

  return (
    <section className="content-section container" id="problemas">
      <div className="section-heading">
        <span className="section-label">Treine seu raciocínio</span>
        <h2>Desafios de xadrez</h2>
        <p>Responda a perguntas rápidas para praticar conceitos importantes do xadrez.</p>
      </div>
      <div className="feature-grid">
        {challenges.map((challenge) => {
          const selected = selectedAnswers[challenge.id] ?? "";
          const checked = Boolean(checkedAnswers[challenge.id]);
          const correct = checked && Number(selected) === challenge.answer;

          return (
            <article className="feature-card challenge-card" key={challenge.id}>
              <div className={"feature-icon " + challenge.iconClass} aria-hidden="true">{challenge.icon}</div>
              <span className="difficulty">{challenge.level}</span>
              <h3>{challenge.title}</h3>
              <p>{challenge.description}</p>
              <div className="challenge-quiz">
                <strong>{challenge.question}</strong>
                <label className="challenge-select-label" htmlFor={"challenge-" + challenge.id}>Sua resposta</label>
                <select
                  id={"challenge-" + challenge.id}
                  value={selected}
                  onChange={(event) => {
                    setSelectedAnswers((current) => ({ ...current, [challenge.id]: event.target.value }));
                    setCheckedAnswers((current) => ({ ...current, [challenge.id]: false }));
                  }}
                >
                  <option value="">Escolha uma alternativa</option>
                  {challenge.options.map((option, index) => (
                    <option value={String(index)} key={option}>{option}</option>
                  ))}
                </select>
                {!checked ? (
                  <button className="button button-primary button-full" type="button" disabled={selected === ""} onClick={() => checkAnswer(challenge.id)}>
                    Conferir resposta
                  </button>
                ) : (
                  <div className={"challenge-feedback " + (correct ? "is-correct" : "is-wrong")} role="status">
                    <strong>{correct ? "Resposta correta!" : "Não foi dessa vez."}</strong>
                    <p>{challenge.explanation}</p>
                    {!correct && <button className="button button-outline button-full" type="button" onClick={() => retry(challenge.id)}>Tentar novamente</button>}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function HistorySection() {
  const { user } = useAuth();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    if (!user) {
      setGames([]);
      setError("");
      setLoading(false);
      return () => { active = false; };
    }

    setLoading(true);
    setError("");
    getMyGames(user.id)
      .then((items) => {
        if (active) setGames(items);
      })
      .catch((loadError) => {
        console.error("Erro ao carregar histórico:", loadError);
        if (active) setError("Não foi possível carregar o histórico. Confirme se o SQL do Supabase já foi executado.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [user]);

  const computerGames = games.filter((game) => game.opponent_type === "computer");
  const wins = computerGames.filter((game) => game.result === "white_win").length;
  const losses = computerGames.filter((game) => game.result === "black_win").length;
  const draws = computerGames.filter((game) => game.result === "draw").length;

  function resultLabel(game) {
    if (game.result === "draw") return "Empate";
    if (game.opponent_type === "computer") {
      return game.result === "white_win" ? "Vitória contra o computador" : "Derrota contra o computador";
    }
    return game.result === "white_win" ? "Vitória das brancas" : "Vitória das pretas";
  }

  function timeLabel(value) {
    return ({ rapid: "Rápida · 10 min", blitz: "Blitz · 5 min", bullet: "Bullet · 1 min" })[value] || value;
  }

  function durationLabel(seconds) {
    const minutes = Math.floor((seconds || 0) / 60);
    const rest = (seconds || 0) % 60;
    return minutes ? minutes + " min " + rest + " s" : rest + " s";
  }

  return (
    <section className="content-section container" id="partidas">
      <div className="section-heading">
        <span className="section-label">Partidas</span>
        <h2>Meu histórico</h2>
        <p>Veja as partidas que você concluiu e acompanhe seus resultados.</p>
      </div>

      {!user ? (
        <article className="panel history-panel">
          <h3>Entre para consultar seu histórico</h3>
          <p className="small-note">Cada aluno tem uma conta e só consegue visualizar as próprias partidas.</p>
          <a className="button button-primary" href="#conta">Entrar ou criar conta</a>
        </article>
      ) : (
        <article className="panel history-panel">
          <div className="history-header">
            <h3>Seu desempenho contra o computador</h3>
            <span className="difficulty">{computerGames.length} partidas</span>
          </div>
          <div className="stat-grid">
            <div className="stat-card"><strong>{wins}</strong><span>Vitórias</span></div>
            <div className="stat-card"><strong>{losses}</strong><span>Derrotas</span></div>
            <div className="stat-card"><strong>{draws}</strong><span>Empates</span></div>
          </div>
          <p className="small-note">As estatísticas consideram partidas contra o computador, nas quais você joga com as brancas. Partidas entre duas pessoas também ficam no histórico, mas não entram nesses números.</p>

          <div className="history-header history-list-heading">
            <h3>Partidas recentes</h3>
          </div>
          {loading ? (
            <p className="small-note">Carregando suas partidas...</p>
          ) : error ? (
            <p className="auth-feedback error" role="alert">{error}</p>
          ) : games.length === 0 ? (
            <p className="small-note">Você ainda não tem partidas salvas. Termine uma partida para ela aparecer aqui.</p>
          ) : (
            <ol className="history-list">
              {games.map((game) => (
                <li className="history-item" key={game.id}>
                  <div className="history-item-main">
                    <strong>{resultLabel(game)}</strong>
                    <p>{timeLabel(game.time_control)} · {game.opponent_type === "computer" ? "Contra computador" : "Dois jogadores"} · {game.move_count} lances</p>
                    <span className="history-reason">{new Date(game.finished_at).toLocaleString("pt-BR")} · {durationLabel(game.duration_seconds)}</span>
                    {game.pgn && (
                      <details className="history-pgn">
                        <summary>Ver notação PGN</summary>
                        <pre>{game.pgn}</pre>
                      </details>
                    )}
                  </div>
                  <span className="history-move-count">{game.result === "draw" ? "½–½" : game.result === "white_win" ? "1–0" : "0–1"}</span>
                </li>
              ))}
            </ol>
          )}
        </article>
      )}
    </section>
  );
}

export function LearningSection() {
  return (
    <section className="content-section container" id="aprendizado">
      <div className="section-heading">
        <span className="section-label">Aprenda no seu ritmo</span>
        <h2>Como as peças se movimentam</h2>
        <p>Resumo introdutório das peças do xadrez.</p>
      </div>
      <div className="learning-grid">
        {pieces.map((piece) => (
          <article className="feature-card" key={piece.title}>
            <div className={"feature-icon " + piece.iconClass} aria-hidden="true">{piece.icon}</div>
            <h3>{piece.title}</h3><p>{piece.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}