import type { ReactNode } from "react";

interface BoardProps {
  squares: readonly (string | null)[];
  onSquareClick: (index: number) => void;
  selectedSquare?: number | null;
}

export default function Board({
  squares,
  onSquareClick,
  selectedSquare = null,
}: BoardProps) {
  return (
    <div className="board" role="group" aria-label="Chorus Lapilli board">
      {Array.from({ length: 9 }, (_, index) => (
        <button
          key={index}
          type="button"
          className={`square${selectedSquare === index ? " selected" : ""}`}
          data-testid={`square-${String(index)}`}
          aria-label={`Square ${String(index + 1)}`}
          aria-pressed={selectedSquare === index}
          onClick={() => {
            onSquareClick(index);
          }}
        >
          {squares[index] as ReactNode}
        </button>
      ))}
    </div>
  );
}
