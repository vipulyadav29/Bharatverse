/**
 * ============================================================================
 * BHARATVERSE MOKSHA PATAM ENGINE
 * ============================================================================
 * Historical Origin & Philosophy:
 * Moksha Patam (also known as Gyan Chauper - "The Game of Knowledge") was
 * created in ancient and medieval India (attributed to Saint Dnyaneshwar in
 * the 13th century CE, with roots tracing back to early Vedic antiquity).
 *
 * It is the direct original philosophical ancestor of the Western board game
 * "Snakes and Ladders". Unlike modern sanitized children's versions, Moksha
 * Patam was conceived as an interactive spiritual and moral journey of karma:
 * - Ladders represent Virtues (Punya / Daivi Sampat) that elevate human consciousness.
 * - Snakes represent Vices (Papa / Asuri Sampat) that drag the soul back into lower rebirth.
 * - The 100th square represents "Moksha" (Spiritual Liberation from Samsara).
 *
 * Board Architecture:
 * - 10x10 Grid (100 squares).
 * - Boustrophedon numbering:
 *   - Row 1: Squares 1 (bottom left) to 10 (bottom right)
 *   - Row 2: Squares 11 (right) to 20 (left)
 *   ... zigzagging up to Row 10: Squares 91 to 100.
 * ============================================================================
 */

export const MOKSHA_LADDERS = {
  12: { target: 31, virtue: 'Bhakti', virtueHi: 'भक्ति', meaning: 'Devotion and humility ascend the spirit.' },
  28: { target: 84, virtue: 'Vidya', virtueHi: 'विद्या', meaning: 'True wisdom and knowledge transcend ignorance.' },
  36: { target: 44, virtue: 'Dana', virtueHi: 'दान', meaning: 'Generosity and selfless charity elevate karma.' },
  51: { target: 67, virtue: 'Daya', virtueHi: 'दया', meaning: 'Universal compassion guides righteous conduct.' },
  71: { target: 91, virtue: 'Tapas', virtueHi: 'तपस्', meaning: 'Disciplined austerity purifies consciousness.' },
  80: { target: 100, virtue: 'Moksha', virtueHi: 'मोक्ष', meaning: 'Attainment of ultimate liberation and union.' },
};

export const MOKSHA_SNAKES = {
  47: { target: 26, vice: 'Moha', viceHi: 'मोह', meaning: 'Worldly delusion and blind attachment lead to a fall.' },
  56: { target: 53, vice: 'Lobha', viceHi: 'लोभ', meaning: 'Greed disrupts inner tranquility.' },
  62: { target: 19, vice: 'Mada', viceHi: 'मद', meaning: 'Arrogance and intoxicant vanity bring downfall.' },
  87: { target: 24, vice: 'Krodha', viceHi: 'क्रोध', meaning: 'Uncontrolled anger consumes righteous judgment.' },
  95: { target: 75, vice: 'Ahankara', viceHi: 'अहङ्कार', meaning: 'Ego and pride pull the seeker away from liberation.' },
  98: { target: 78, vice: 'Maya', viceHi: 'माया', meaning: 'Cosmic illusion veils the final threshold.' },
};

export const createInitialMokshaBoard = (playerCount = 2) => {
  return {
    playerCount,
    boardSize: 100,
    players: {
      gold: {
        id: 'gold',
        name: 'Player 1 (Seeker)',
        position: 0, // 0 = start gate before square 1
        color: 'gold',
        movesTaken: 0,
        laddersClimbed: 0,
        snakesEncountered: 0,
      },
      silver: {
        id: 'silver',
        name: 'Player 2 (AI Guide)',
        position: 0,
        color: 'silver',
        movesTaken: 0,
        laddersClimbed: 0,
        snakesEncountered: 0,
      },
    },
    activeColors: ['gold', 'silver'],
    lastDiceRoll: null,
    winner: null,
  };
};

export const rollMokshaDice = () => {
  return Math.floor(Math.random() * 6) + 1;
};

// Calculate coordinates on 10x10 board from square number (1 to 100)
export const getSquareCoordinates = (squareNum) => {
  if (squareNum <= 0) return { row: 9, col: 0 };
  if (squareNum > 100) squareNum = 100;

  const zeroIndex = squareNum - 1;
  const rowFromBottom = Math.floor(zeroIndex / 10);
  const row = 9 - rowFromBottom; // 0 is top row (91-100), 9 is bottom row (1-10)

  let col;
  if (rowFromBottom % 2 === 0) {
    // Left to right
    col = zeroIndex % 10;
  } else {
    // Right to left
    col = 9 - (zeroIndex % 10);
  }

  return { row, col };
};

// Apply Moksha Patam Move
export const applyMokshaMove = (boardState, playerColor, diceValue) => {
  const newBoard = JSON.parse(JSON.stringify(boardState));
  const player = newBoard.players[playerColor];
  if (!player) return { newBoard, event: null, isWinner: false };

  player.movesTaken = (player.movesTaken || 0) + 1;
  const currentPos = player.position;
  let targetPos = currentPos + diceValue;

  // Exact roll or overshoot handling:
  // If target exceeds 100, it bounces backwards from 100
  if (targetPos > 100) {
    const overshoot = targetPos - 100;
    targetPos = 100 - overshoot;
  }

  let eventType = 'normal';
  let eventDetail = null;

  // Check Ladder
  if (MOKSHA_LADDERS[targetPos]) {
    const ladder = MOKSHA_LADDERS[targetPos];
    eventType = 'ladder';
    eventDetail = {
      from: targetPos,
      to: ladder.target,
      virtue: ladder.virtue,
      virtueHi: ladder.virtueHi,
      meaning: ladder.meaning,
    };
    targetPos = ladder.target;
    player.laddersClimbed = (player.laddersClimbed || 0) + 1;
  }
  // Check Snake
  else if (MOKSHA_SNAKES[targetPos]) {
    const snake = MOKSHA_SNAKES[targetPos];
    eventType = 'snake';
    eventDetail = {
      from: targetPos,
      to: snake.target,
      vice: snake.vice,
      viceHi: snake.viceHi,
      meaning: snake.meaning,
    };
    targetPos = snake.target;
    player.snakesEncountered = (player.snakesEncountered || 0) + 1;
  }

  player.position = targetPos;
  const isWinner = targetPos === 100;
  if (isWinner) {
    newBoard.winner = playerColor;
  }

  return {
    newBoard,
    from: currentPos,
    to: targetPos,
    diceValue,
    eventType,
    eventDetail,
    isWinner,
  };
};
