/**
 * ============================================================================
 * BHARATVERSE CHATURANGA ENGINE
 * ============================================================================
 * Historical Rule Variant Implemented:
 * Classical 2-Player Chaturanga on the 8x8 Ashtapada board as documented by
 * early Arab and Persian ludological treatises (al-Adli c. 840 CE, al-Biruni 1030 CE).
 *
 * Traditional Piece Roles & Movements:
 * 1. Raja (King): Moves 1 step in any direction (orthogonal or diagonal). No castling.
 * 2. Mantri (Minister/Counselor): Moves 1 square diagonally (Ferz move).
 * 3. Ratha (Chariot): Moves straight orthogonal rays (any number of unobstructed squares).
 * 4. Gaja (War Elephant): Jumps exactly 2 squares diagonally, leaping over any intervening piece.
 * 5. Ashva / Turanga (Warhorse): L-shape leap (2 squares orthogonal, 1 perpendicular), leaping over pieces.
 * 6. Padati (Foot Soldier): Moves 1 square straight forward without capturing; captures 1 square diagonally forward.
 *    No initial 2-square double step. No en-passant.
 *    Promotion: Upon reaching the opposing back rank, promotes into a Mantri.
 *
 * Ancient Victory Conditions:
 * 1. Capturing the enemy Raja.
 * 2. Checkmate (Raja threatened with no legal escape).
 * 3. Bare King (Kakakashtha): Capturing all enemy pieces except the Raja.
 * ============================================================================
 */

export const PIECE_VALUES = {
  Raja: 10000,
  Ratha: 500,
  Ashva: 320,
  Turanga: 320,
  Gaja: 300,
  Mantri: 250,
  Padati: 100,
};

export const createInitialBoard = () => {
  const board = Array(8)
    .fill(null)
    .map(() => Array(8).fill(null));

  // Black back rank (Row 0): Ratha, Ashva, Gaja, Mantri, Raja, Gaja, Ashva, Ratha
  const blackBack = ['Ratha', 'Ashva', 'Gaja', 'Mantri', 'Raja', 'Gaja', 'Ashva', 'Ratha'];
  blackBack.forEach((type, col) => {
    board[0][col] = { type, color: 'black', id: `b_${type}_${col}` };
  });

  // Black pawns (Row 1)
  for (let col = 0; col < 8; col++) {
    board[1][col] = { type: 'Padati', color: 'black', id: `b_Padati_${col}` };
  }

  // White pawns (Row 6)
  for (let col = 0; col < 8; col++) {
    board[6][col] = { type: 'Padati', color: 'white', id: `w_Padati_${col}` };
  }

  // White back rank (Row 7): Ratha, Ashva, Gaja, Mantri, Raja, Gaja, Ashva, Ratha
  const whiteBack = ['Ratha', 'Ashva', 'Gaja', 'Mantri', 'Raja', 'Gaja', 'Ashva', 'Ratha'];
  whiteBack.forEach((type, col) => {
    board[7][col] = { type, color: 'white', id: `w_${type}_${col}` };
  });

  return board;
};

// Check if square is inside the 8x8 Ashtapada board
export const isInside = (row, col) => row >= 0 && row < 8 && col >= 0 && col < 8;

// Get legal moves for a piece at (r, c)
export const getLegalMovesForPiece = (board, r, c) => {
  const piece = board[r]?.[c];
  if (!piece) return [];

  const moves = [];
  const { type, color } = piece;
  const oppColor = color === 'white' ? 'black' : 'white';

  const addMoveIfValid = (targetR, targetC) => {
    if (!isInside(targetR, targetC)) return false;
    const target = board[targetR][targetC];
    if (!target) {
      moves.push({ from: { r, c }, to: { r: targetR, c: targetC }, captured: null });
      return true; // Empty square
    }
    if (target.color === oppColor) {
      moves.push({ from: { r, c }, to: { r: targetR, c: targetC }, captured: target.type });
      return false; // Captured opponent piece, ray stops
    }
    return false; // Blocked by friendly piece, ray stops
  };

  switch (type) {
    case 'Raja': {
      // King moves 1 step in any direction
      const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
      ];
      for (const [dr, dc] of directions) {
        addMoveIfValid(r + dr, c + dc);
      }
      break;
    }

    case 'Mantri': {
      // Counselor/Minister moves 1 square diagonally
      const diag = [
        [-1, -1], [-1, 1],
        [1, -1],  [1, 1],
      ];
      for (const [dr, dc] of diag) {
        addMoveIfValid(r + dr, c + dc);
      }
      break;
    }

    case 'Ratha': {
      // Chariot moves orthogonal rays
      const directions = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
      ];
      for (const [dr, dc] of directions) {
        let step = 1;
        while (true) {
          const nr = r + dr * step;
          const nc = c + dc * step;
          if (!isInside(nr, nc)) break;
          const target = board[nr][nc];
          if (!target) {
            moves.push({ from: { r, c }, to: { r: nr, c: nc }, captured: null });
            step++;
          } else {
            if (target.color === oppColor) {
              moves.push({ from: { r, c }, to: { r: nr, c: nc }, captured: target.type });
            }
            break;
          }
        }
      }
      break;
    }

    case 'Gaja': {
      // Elephant in traditional Chaturanga: Jumps 2 squares diagonally over any piece
      const jumps = [
        [-2, -2], [-2, 2],
        [2, -2],  [2, 2],
      ];
      for (const [dr, dc] of jumps) {
        addMoveIfValid(r + dr, c + dc);
      }
      break;
    }

    case 'Ashva':
    case 'Turanga': {
      // Horse moves L-shape leaps
      const knightMoves = [
        [-2, -1], [-2, 1],
        [-1, -2], [-1, 2],
        [1, -2],  [1, 2],
        [2, -1],  [2, 1],
      ];
      for (const [dr, dc] of knightMoves) {
        addMoveIfValid(r + dr, c + dc);
      }
      break;
    }

    case 'Padati': {
      // Foot soldier: 1 step forward, diagonal captures
      const forwardDir = color === 'white' ? -1 : 1;
      const fRow = r + forwardDir;

      // 1-step straight advance to empty square
      if (isInside(fRow, c) && !board[fRow][c]) {
        moves.push({ from: { r, c }, to: { r: fRow, c }, captured: null });
      }

      // Diagonal captures
      for (const dc of [-1, 1]) {
        const capC = c + dc;
        if (isInside(fRow, capC)) {
          const target = board[fRow][capC];
          if (target && target.color === oppColor) {
            moves.push({ from: { r, c }, to: { r: fRow, c: capC }, captured: target.type });
          }
        }
      }
      break;
    }

    default:
      break;
  }

  return moves;
};

// Get all legal moves for a player color
export const getAllLegalMoves = (board, color) => {
  const allMoves = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece && piece.color === color) {
        const pieceMoves = getLegalMovesForPiece(board, r, c);
        allMoves.push(...pieceMoves);
      }
    }
  }
  return allMoves;
};

// Check if King of given color is present
export const findKing = (board, color) => {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.type === 'Raja' && p.color === color) {
        return { r, c };
      }
    }
  }
  return null;
};

// Check if King of given color is in check
export const isKingInCheck = (board, color) => {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;
  const oppColor = color === 'white' ? 'black' : 'white';
  const oppMoves = getAllLegalMoves(board, oppColor);
  return oppMoves.some((m) => m.to.r === kingPos.r && m.to.c === kingPos.c);
};

// Check Bare King condition (Kakakashtha): Does this color have only their Raja left?
export const isBareKing = (board, color) => {
  let count = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.color === color) {
        count++;
        if (count > 1) return false;
      }
    }
  }
  return count === 1;
};

// Execute move on a cloned board, handling promotion
export const makeMove = (board, move) => {
  const newBoard = board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
  const { from, to } = move;
  const movingPiece = newBoard[from.r][from.c];
  if (!movingPiece) return { board: newBoard, captured: null, promoted: false };

  const capturedPiece = newBoard[to.r][to.c];
  newBoard[to.r][to.c] = movingPiece;
  newBoard[from.r][from.c] = null;

  // Promotion: Padati reaching back rank becomes Mantri
  let promoted = false;
  if (movingPiece.type === 'Padati') {
    if ((movingPiece.color === 'white' && to.r === 0) || (movingPiece.color === 'black' && to.r === 7)) {
      movingPiece.type = 'Mantri';
      promoted = true;
    }
  }

  return {
    board: newBoard,
    captured: capturedPiece ? capturedPiece.type : null,
    promoted,
  };
};

// Board evaluation function
export const evaluateBoard = (board, povColor = 'black') => {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) continue;

      const val = PIECE_VALUES[piece.type] || 0;
      // Positional center bias
      let posBonus = 0;
      if (r >= 2 && r <= 5 && c >= 2 && c <= 5) posBonus += 15;
      if (piece.type === 'Padati') {
        const advancement = piece.color === 'black' ? r : 7 - r;
        posBonus += advancement * 10;
      }

      const totalVal = val + posBonus;
      if (piece.color === povColor) {
        score += totalVal;
      } else {
        score -= totalVal;
      }
    }
  }
  return score;
};

// Minimax with Alpha-Beta pruning for Hard AI
export const minimax = (board, depth, alpha, beta, isMaximizing, aiColor) => {
  const oppColor = aiColor === 'white' ? 'black' : 'white';
  const currentColor = isMaximizing ? aiColor : oppColor;

  // Check king capture win
  const aiKing = findKing(board, aiColor);
  const oppKing = findKing(board, oppColor);
  if (!oppKing) return 50000;
  if (!aiKing) return -50000;

  if (depth === 0) {
    return evaluateBoard(board, aiColor);
  }

  const legalMoves = getAllLegalMoves(board, currentColor);
  if (legalMoves.length === 0) {
    return isMaximizing ? -20000 : 20000;
  }

  // Order moves: captures first
  legalMoves.sort((a, b) => (b.captured ? 1 : 0) - (a.captured ? 1 : 0));

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const move of legalMoves) {
      const { board: nextBoard } = makeMove(board, move);
      const evalScore = minimax(nextBoard, depth - 1, alpha, beta, false, aiColor);
      maxEval = Math.max(maxEval, evalScore);
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) break; // Alpha-beta cutoff
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of legalMoves) {
      const { board: nextBoard } = makeMove(board, move);
      const evalScore = minimax(nextBoard, depth - 1, alpha, beta, true, aiColor);
      minEval = Math.min(minEval, evalScore);
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) break; // Alpha-beta cutoff
    }
    return minEval;
  }
};

// Compute genuine best move for AI according to chosen difficulty
export const getAIMove = (board, aiColor = 'black', difficulty = 'medium') => {
  const legalMoves = getAllLegalMoves(board, aiColor);
  if (legalMoves.length === 0) return null;

  // Easy: Makes legal moves, selects randomly with occasional preference for free captures
  if (difficulty === 'easy') {
    const captures = legalMoves.filter((m) => Boolean(m.captured));
    if (captures.length > 0 && Math.random() < 0.4) {
      return captures[Math.floor(Math.random() * captures.length)];
    }
    const randomIndex = Math.floor(Math.random() * legalMoves.length);
    return legalMoves[randomIndex];
  }

  // Medium: 1-ply tactical greedy evaluation with piece values, center control, and position
  if (difficulty === 'medium') {
    let bestMove = legalMoves[0];
    let bestScore = -Infinity;

    for (const move of legalMoves) {
      const { board: nextBoard, captured } = makeMove(board, move);
      let score = 0;
      if (captured) {
        score += (PIECE_VALUES[captured] || 50) * 2;
      }
      score += evaluateBoard(nextBoard, aiColor);
      score += Math.random() * 15; // Small variation to avoid mechanical play

      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }
    return bestMove;
  }

  // Hard: Minimax depth 2 with alpha-beta pruning, capture ordering, and king threats
  let bestMove = legalMoves[0];
  let bestScore = -Infinity;
  const depth = 2;

  legalMoves.sort((a, b) => (b.captured ? 1 : 0) - (a.captured ? 1 : 0));

  for (const move of legalMoves) {
    const { board: nextBoard } = makeMove(board, move);
    const score = minimax(nextBoard, depth - 1, -Infinity, Infinity, false, aiColor);
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
};
