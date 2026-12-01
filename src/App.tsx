import { useState } from "react";
import Board from "./components/Board";

type Player = "X" | "O";

export default function App() {
  const [squares, setSquares] = useState<(Player | null)[]>(
    Array(9).fill(null),
  );
  const [nextPlayer, setNextPlayer] = useState<Player>("X");
  const [selectedSquare, setSelectedSquare] = useState<number | null>(null);

  // Starter interaction only: placement, not the full Chorus Lapilli rules.
  // Implement legal moves, movement, center restrictions, and winning here.
  function handleSquareClick(index: number) {
    if (
      squares[index] !== null ||
      squares.filter((value) => value === nextPlayer).length >= 3
    )
      return;
    setSquares((previous) =>
      previous.map((value, i) => (i === index ? nextPlayer : value)),
    );
    setNextPlayer((previous) => (previous === "X" ? "O" : "X"));
    setSelectedSquare(null);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setNextPlayer("X");
    setSelectedSquare(null);
  }

  return (
    <main className="game-shell">
      <h1>Chorus Lapilli</h1>
      <p className="game-description">
        Place three pieces, then move to adjacent empty squares to make three in
        a row.
      </p>
      <p className="status" role="status">
        Next player: {nextPlayer}
      </p>
      <Board
        squares={squares}
        onSquareClick={handleSquareClick}
        selectedSquare={selectedSquare}
      />
      <button type="button" className="reset-button" onClick={resetGame}>
        New game
      </button>
    </main>
  );
}
