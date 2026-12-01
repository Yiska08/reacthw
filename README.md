# Chorus Lapilli starter

React + Vite + Playwright. The board is a **starter**, not a finished game. It supports the first three placements per player and reset. The remaining game rules are deliberately left for implementation.

## Setup

```sh
npm install
npx playwright install chromium
npm run dev
```

## E2E tests

```sh
npm test
npm run test:ui
npm run test:headed
```

Playwright starts Vite automatically for tests. `tests/board.spec.ts` covers the starter UI and placement behavior. `tests/rules.spec.ts` defines the intended Chorus Lapilli behavior and **will fail until the rules are implemented**. Tests run in isolated browser contexts with a fresh board.

## Board contract

`src/components/Board.tsx` renders nine `.square` buttons in row-major order, with `data-testid="square-0"` through `square-8`. The board accepts `squares`, `onSquareClick`, and `selectedSquare`. `src/App.tsx` currently owns state and basic placement logic; add game logic there or extract it into a hook.

## Rules to implement

1. Alternate X and O placements until each player has three pieces.
2. On subsequent turns, select one of the current player's pieces and then an adjacent empty destination (including diagonals).
3. Reject invalid two-click moves and clear the selection without advancing the turn.
4. When the current player has a piece in the center, a move must win or vacate the center.
5. Detect three-in-a-row wins, report the winner, and stop accepting moves.

The assignment also requests a `tic-tac-toe.txt` lab notebook. Keep that log as you implement the game.
