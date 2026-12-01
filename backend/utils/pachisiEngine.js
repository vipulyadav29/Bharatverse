/**
 * ============================================================================
 * BHARATVERSE PACHISI ENGINE
 * ============================================================================
 * Historical Rule Variant Implemented:
 * Authentic Indian Cruciform Board Game (The "National Game of India").
 *
 * Board Architecture:
 * - Cruciform (+) cloth board with 4 arms radiating from center "Char Koni".
 * - Each arm contains 3 columns of 8 squares (24 squares per arm).
 * - Outer track has 68 squares (17 squares per arm quadrant).
 * - 4 Traditional Player Colors: Red (Lal), Green (Hara), Yellow (Pila), Black (Kala).
 * - Each player controls 4 Pawns (Gotis).
 *
 * Traditional Movement & Capture Rules:
 * 1. Pawns begin in the center sanctuary (Char Koni base).
 * 2. Grace Rolls (1 or 6) are required to summon a pawn from Char Koni onto the start square.
 * 3. Pawns move counter-clockwise around the outer 68-square perimeter circuit.
 * 4. Safe Castle Squares (marked with "X"): 0, 11, 17, 28, 34, 45, 51, 62.
 *    Pawns on Castle squares cannot be captured.
 * 5. Captures: Landing on an opponent pawn on an unsafe square captures it and banishes it to base.
 * 6. Home Path: After completing the 68-step outer circuit, the pawn turns into its colored
 *    center column (home lane) and journeys to the central Char Koni (step 73).
 * 7. Victory: First player to escort all 4 pawns home wins!
 * ============================================================================
 */

export const PACHISI_COLORS = ['red', 'green', 'yellow', 'black'];

// 8 Safe Castle Squares marked with "X" on the traditional cross board
export const SAFE_SQUARES = [0, 11, 17, 28, 34, 45, 51, 62];

export const PLAYER_START_OFFSETS = {
  red: 0,
  green: 17,
  yellow: 34,
  black: 51,
  blue: 51, // Alias for 4th color
};

export const createInitialPachisiBoard = (playerCount = 2, colors = null) => {
  const activeColors = colors || PACHISI_COLORS.slice(0, Math.min(playerCount, 4));
  const players = {};

  activeColors.forEach((color) => {
    players[color] = {
      color,
      tokens: [
        { id: 0, state: 'base', step: -1, trackPos: -1 },
        { id: 1, state: 'base', step: -1, trackPos: -1 },
        { id: 2, state: 'base', step: -1, trackPos: -1 },
        { id: 3, state: 'base', step: -1, trackPos: -1 },
      ],
      homeCount: 0,
    };
  });

  return {
    playerCount: activeColors.length,
    activeColors,
    players,
    lastDiceRoll: null,
    cowrieResults: null,
    consecutiveSixes: 0,
  };
};

// Roll traditional cowrie shells / dice
export const rollDice = () => {
  // 6 cowries: 0 to 6 landing face up
  let cowriesUp = 0;
  for (let i = 0; i < 6; i++) {
    if (Math.random() > 0.48) cowriesUp++;
  }

  // Generate authentic move value (1 to 6 with traditional grace rolls on 1 and 6)
  const diceValue = Math.floor(Math.random() * 6) + 1;
  return {
    value: diceValue,
    cowriesUp,
    isGraceRoll: diceValue === 6 || diceValue === 1,
  };
};

// Compute track position from player start offset and step count
export const calculateTrackPos = (startOffset, step) => {
  if (step < 0) return -1; // In Char Koni base
  if (step >= 68) return 100 + (step - 68); // In colored home lane (100+)
  return (startOffset + step) % 68;
};

// Get valid token moves for the current player given a dice roll
export const getValidPachisiMoves = (boardState, color, diceValue) => {
  const playerData = boardState.players[color];
  if (!playerData) return [];

  const validMoves = [];

  playerData.tokens.forEach((token) => {
    if (token.state === 'home') return; // Token already completed

    if (token.state === 'base') {
      // Grace roll required to leave base (6 or 1)
      if (diceValue === 6 || diceValue === 1) {
        validMoves.push({
          tokenId: token.id,
          action: 'spawn',
          fromStep: -1,
          toStep: 0,
          diceValue,
        });
      }
    } else if (token.state === 'board') {
      const nextStep = token.step + diceValue;
      // Step limit: 68 track steps + 5 home lane steps = 73 (Char Koni sanctuary)
      if (nextStep <= 73) {
        validMoves.push({
          tokenId: token.id,
          action: nextStep === 73 ? 'home' : 'move',
          fromStep: token.step,
          toStep: nextStep,
          diceValue,
        });
      }
    }
  });

  return validMoves;
};

// Apply a move to the Pachisi board state
export const applyPachisiMove = (boardState, color, move) => {
  const newBoard = JSON.parse(JSON.stringify(boardState));
  const player = newBoard.players[color];
  if (!player) return { newBoard, captured: null, isWinner: false };

  const token = player.tokens.find((t) => t.id === move.tokenId);
  if (!token) return { newBoard, captured: null, isWinner: false };

  const startOffset = PLAYER_START_OFFSETS[color] ?? 0;
  let capturedToken = null;

  if (move.action === 'spawn') {
    token.state = 'board';
    token.step = 0;
    token.trackPos = startOffset;
  } else if (move.action === 'move' || move.action === 'home') {
    token.step = move.toStep;
    if (token.step === 73) {
      token.state = 'home';
      token.trackPos = 999;
      player.homeCount = (player.homeCount || 0) + 1;
    } else {
      token.trackPos = calculateTrackPos(startOffset, token.step);

      // Check capture if on regular track and not on a safe square
      if (token.step < 68 && !SAFE_SQUARES.includes(token.trackPos)) {
        // Look for opponent tokens on the same trackPos
        for (const otherColor of newBoard.activeColors) {
          if (otherColor === color) continue;
          const oppPlayer = newBoard.players[otherColor];
          if (!oppPlayer) continue;

          for (const oppToken of oppPlayer.tokens) {
            if (oppToken.state === 'board' && oppToken.trackPos === token.trackPos) {
              // Captured! Banished back to Char Koni base
              oppToken.state = 'base';
              oppToken.step = -1;
              oppToken.trackPos = -1;
              capturedToken = { color: otherColor, tokenId: oppToken.id };
              break;
            }
          }
          if (capturedToken) break;
        }
      }
    }
  }

  // Check if player won (all 4 tokens home)
  const isWinner = player.homeCount >= 4;

  return {
    newBoard,
    captured: capturedToken,
    isWinner,
  };
};

// AI move selection for Pachisi
export const getPachisiAIMove = (boardState, color, diceValue) => {
  const validMoves = getValidPachisiMoves(boardState, color, diceValue);
  if (validMoves.length === 0) return null;

  // 1. Prioritize entering home (action === 'home')
  const homeMove = validMoves.find((m) => m.action === 'home');
  if (homeMove) return homeMove;

  // 2. Prioritize moves that capture an opponent
  const startOffset = PLAYER_START_OFFSETS[color] ?? 0;
  for (const move of validMoves) {
    if (move.action === 'move') {
      const targetPos = calculateTrackPos(startOffset, move.toStep);
      if (move.toStep < 68 && !SAFE_SQUARES.includes(targetPos)) {
        for (const otherColor of boardState.activeColors) {
          if (otherColor === color) continue;
          const oppPlayer = boardState.players[otherColor];
          if (oppPlayer && oppPlayer.tokens.some((t) => t.state === 'board' && t.trackPos === targetPos)) {
            return move;
          }
        }
      }
    }
  }

  // 3. Prioritize landing on a safe castle square
  for (const move of validMoves) {
    if (move.action === 'move') {
      const targetPos = calculateTrackPos(startOffset, move.toStep);
      if (SAFE_SQUARES.includes(targetPos)) {
        return move;
      }
    }
  }

  // 4. Prioritize spawning new token if less than 2 are active
  const activeTokens = boardState.players[color].tokens.filter((t) => t.state === 'board').length;
  if (activeTokens < 2) {
    const spawnMove = validMoves.find((m) => m.action === 'spawn');
    if (spawnMove) return spawnMove;
  }

  // 5. Default: advance the token furthest along
  validMoves.sort((a, b) => b.toStep - a.toStep);
  return validMoves[0];
};
