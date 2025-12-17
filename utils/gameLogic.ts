
import type { SquareValue, WinResult } from '../constants.ts';

export const calculateWinner = (squares: SquareValue[], gridSize: number): WinResult | null => {
  if (!squares || squares.length !== gridSize * gridSize) {
    return null;
  }

  // Determine needed length to win.
  // Standard Tic-Tac-Toe is N in a row for NxN.
  // But for 6x6, 6 in a row is too hard/often a draw. We use 5.
  const winLength = gridSize === 6 ? 5 : gridSize;

  const getIndex = (row: number, col: number) => row * gridSize + col;
  const getVal = (r: number, c: number) => {
    if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) return null;
    return squares[getIndex(r, c)];
  };

  // Directions to check: Right, Down, Diag-Right-Down, Diag-Left-Down
  const directions = [
    [0, 1],   // Horizontal
    [1, 0],   // Vertical
    [1, 1],   // Diagonal Main (\)
    [1, -1]   // Diagonal Anti (/)
  ];

  // Iterate over every cell
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const current = getVal(r, c);
      // Optimization: Only start checking if the cell is occupied
      if (!current) continue;

      // Check all 4 directions from this cell
      for (const [dr, dc] of directions) {
        let match = true;
        const lineIndices = [getIndex(r, c)];

        // Look ahead 'winLength - 1' steps
        for (let k = 1; k < winLength; k++) {
          const nr = r + dr * k;
          const nc = c + dc * k;
          
          if (getVal(nr, nc) !== current) {
            match = false;
            break;
          }
          lineIndices.push(getIndex(nr, nc));
        }

        if (match) {
          return {
            winner: current,
            line: lineIndices,
          };
        }
      }
    }
  }

  return null;
};

export const checkDraw = (squares: SquareValue[], winResult: WinResult | null): boolean => {
  if (!squares) return false;
  return !winResult && squares.every((square) => square !== null);
};

// --- AI LOGIC ---

type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export const getComputerMove = (
  squares: SquareValue[],
  gridSize: number,
  difficulty: Difficulty
): number => {
  const availableMoves = squares
    .map((val, idx) => (val === null ? idx : null))
    .filter((val) => val !== null) as number[];

  if (availableMoves.length === 0) return -1;

  // 1. EASY: Pure Random
  if (difficulty === 'EASY') {
    const randomIndex = Math.floor(Math.random() * availableMoves.length);
    return availableMoves[randomIndex];
  }

  // Helper to check if a move leads to a win
  const findWinningMove = (player: 'P1' | 'P2'): number => {
    for (const move of availableMoves) {
      const tempSquares = [...squares];
      tempSquares[move] = player;
      if (calculateWinner(tempSquares, gridSize)) {
        return move;
      }
    }
    return -1;
  };

  // 2. MEDIUM: Win if can, Block if must, else Random
  // Computer is usually 'P2'
  const winMove = findWinningMove('P2');
  if (winMove !== -1) return winMove;

  const blockMove = findWinningMove('P1');
  if (blockMove !== -1) return blockMove;

  if (difficulty === 'MEDIUM') {
    const randomIndex = Math.floor(Math.random() * availableMoves.length);
    return availableMoves[randomIndex];
  }

  // 3. HARD: Win -> Block -> Center -> Corners -> Random
  // We already checked Win and Block above.
  
  // Prioritize Center
  const centerIndex = Math.floor((gridSize * gridSize) / 2);
  if (squares[centerIndex] === null) {
    return centerIndex;
  }

  // Prioritize Corners (basic heuristic for standard grids)
  const corners = [
    0, 
    gridSize - 1, 
    gridSize * gridSize - gridSize, 
    gridSize * gridSize - 1
  ];
  const availableCorners = corners.filter(c => squares[c] === null);
  if (availableCorners.length > 0) {
    const randomCorner = availableCorners[Math.floor(Math.random() * availableCorners.length)];
    return randomCorner;
  }

  // Fallback to random
  const randomIndex = Math.floor(Math.random() * availableMoves.length);
  return availableMoves[randomIndex];
};
