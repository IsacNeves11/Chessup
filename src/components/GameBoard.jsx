const PIECES = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" }
};

const PIECE_NAMES = { k: "rei", q: "dama", r: "torre", b: "bispo", n: "cavalo", p: "peão" };

function GameBoard({ game, selectedSquare, legalMoves, lastMove, boardFlipped, disabled, onSquareClick }) {
  const ranks = boardFlipped ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  const files = boardFlipped ? "hgfedcba" : "abcdefgh";
  let checkedName = null;

  if (game.isCheck()) {
    const board = game.board();
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const piece = board[row][col];
        if (piece && piece.type === "k" && piece.color === game.turn()) {
          checkedName = "abcdefgh"[col] + String(8 - row);
        }
      }
    }
  }

  return (
    <>
      <div className="board-frame">
        <div className="board-ranks" aria-hidden="true">{ranks.map((rank) => <span key={rank}>{rank}</span>)}</div>
        <div className="chessboard" role="group" aria-label="Tabuleiro interativo do Chess Up">
          {ranks.flatMap((rank, rowIndex) =>
            files.split("").map((file, colIndex) => {
              const squareName = file + String(rank);
              const piece = game.get(squareName);
              const selected = selectedSquare === squareName;
              const targets = legalMoves.filter((move) => move.to === squareName);
              const capture = targets.some((move) => move.flags.includes("c") || move.flags.includes("e"));
              const isLastMove = lastMove && (lastMove.from === squareName || lastMove.to === squareName);
              const isLight = (rowIndex + colIndex) % 2 === 0;
              const pieceDescription = piece ? (piece.color === "w" ? "branca " : "preta ") + PIECE_NAMES[piece.type] : "casa vazia";
              const className = [
                "square", isLight ? "square-light" : "square-dark",
                piece ? (piece.color === "w" ? "piece-white" : "piece-black") : "",
                selected ? "selected" : "",
                targets.length ? (capture ? "capture-target" : "legal-target") : "",
                isLastMove ? "last-move" : "",
                checkedName === squareName ? "in-check" : ""
              ].filter(Boolean).join(" ");

              return (
                <button key={squareName} type="button" className={className}
                  aria-label={squareName + ", " + pieceDescription} aria-pressed={selected}
                  data-square={squareName} disabled={disabled} onClick={() => onSquareClick(squareName)}>
                  {piece ? PIECES[piece.color][piece.type] : ""}
                </button>
              );
            })
          )}
        </div>
      </div>
      <div className="board-files" aria-hidden="true">
        <span></span>{files.split("").map((file) => <span key={file}>{file}</span>)}
      </div>
    </>
  );
}

export default GameBoard;