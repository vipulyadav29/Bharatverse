import mongoose from 'mongoose';
import Game from '../models/Game.js';
import GameSession from '../models/GameSession.js';
import GameStats from '../models/GameStats.js';
import GameMove from '../models/GameMove.js';
import User from '../models/User.js';
import Achievement from '../models/Achievement.js';
import {
  createInitialBoard,
  getAllLegalMoves,
  getLegalMovesForPiece,
  makeMove,
  isKingInCheck,
  isBareKing,
  getAIMove,
} from '../utils/chaturangaEngine.js';
import {
  createInitialPachisiBoard,
  rollDice,
  getValidPachisiMoves,
  applyPachisiMove,
  getPachisiAIMove,
} from '../utils/pachisiEngine.js';
import {
  createInitialMokshaBoard,
  rollMokshaDice,
  applyMokshaMove,
} from '../utils/mokshaPatamEngine.js';
import { initialGamesCatalog } from '../utils/seedGamesData.js';

// Global In-Memory Stores (Ensure flawless gameplay even during DB transitions)
const inMemoryGameSessions = new Map();
const inMemoryUserStats = new Map();

export const findSession = async (sessionId) => {
  if (!sessionId) return null;
  const strId = String(sessionId);
  if (inMemoryGameSessions.has(strId)) {
    return inMemoryGameSessions.get(strId);
  }
  if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(sessionId)) {
    try {
      const doc = await GameSession.findById(sessionId);
      if (doc) {
        inMemoryGameSessions.set(strId, doc);
        return doc;
      }
    } catch {
      // Continue gracefully
    }
  }
  return null;
};

// Helper: Ensure user game stats exist (in DB or in-memory cache)
export const ensureUserGameStats = async (userId, userDetails = {}) => {
  if (!userId) return null;
  const strUserId = String(userId);

  // If MongoDB is connected, find or create in DB
  if (mongoose.connection.readyState === 1) {
    try {
      let stats = await GameStats.findOne({ userId });
      if (!stats) {
        stats = await GameStats.create({
          userId,
          totalGames: 0,
          gamesWon: 0,
          gamesLost: 0,
          gamesDrawn: 0,
          totalPoints: 0,
          chaturangaWins: 0,
          pachisiWins: 0,
          mokshaPatamWins: 0,
          currentStreak: 0,
          bestStreak: 0,
          rank: 1,
          recentGames: [],
        });
      }
      return stats;
    } catch (err) {
      console.warn('[ensureUserGameStats DB error]:', err.message);
    }
  }

  // In-memory fallback
  if (inMemoryUserStats.has(strUserId)) {
    return inMemoryUserStats.get(strUserId);
  }

  const memStats = {
    userId: strUserId,
    username: userDetails.fullName || 'Explorer',
    profilePhoto: userDetails.profilePhoto || '',
    totalGames: 0,
    gamesWon: 0,
    gamesLost: 0,
    gamesDrawn: 0,
    totalPoints: 0,
    chaturangaWins: 0,
    pachisiWins: 0,
    mokshaPatamWins: 0,
    currentStreak: 0,
    bestStreak: 0,
    rank: 1,
    recentGames: [],
    save: async function () {
      inMemoryUserStats.set(strUserId, this);
      return this;
    },
  };
  inMemoryUserStats.set(strUserId, memStats);
  return memStats;
};

// ============================================================
// 1. GET /api/games
// ============================================================
export const getGames = async (req, res) => {
  try {
    let games = [];
    if (mongoose.connection.readyState === 1) {
      games = await Game.find({}).sort({ order: 1 }).lean();
    }
    if (!games || games.length === 0) {
      games = initialGamesCatalog;
    }
    return res.status(200).json({
      success: true,
      count: games.length,
      games,
    });
  } catch (err) {
    console.warn('[Game - getGames fallback]:', err.message);
    return res.status(200).json({
      success: true,
      count: initialGamesCatalog.length,
      games: initialGamesCatalog,
    });
  }
};

// ============================================================
// 1b. GET /api/games/health
// ============================================================
export const getGameHealth = async (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;
  return res.status(200).json({
    success: true,
    service: 'BharatVerse Games Engine',
    status: 'operational',
    database: isDbConnected ? 'connected' : 'in-memory-fallback',
    supportedGames: ['chaturanga', 'pachisi', 'moksha-patam'],
    activeSessionsInMemory: inMemoryGameSessions.size,
    timestamp: new Date().toISOString(),
  });
};

// ============================================================
// 2. GET /api/games/:gameId
// ============================================================
export const getGameById = async (req, res) => {
  try {
    const { gameId } = req.params;
    const slugLower = gameId.toLowerCase();
    let game = null;

    if (mongoose.connection.readyState === 1) {
      if (mongoose.Types.ObjectId.isValid(gameId)) {
        game = await Game.findById(gameId).lean();
      }
      if (!game) {
        game = await Game.findOne({ gameSlug: slugLower }).lean();
      }
    }
    if (!game) {
      game = initialGamesCatalog.find(
        (g) => g.gameSlug === slugLower || g._id?.toString() === gameId
      );
    }

    if (!game) {
      return res.status(404).json({ success: false, message: 'Game not found' });
    }

    return res.status(200).json({ success: true, game });
  } catch (err) {
    const game = initialGamesCatalog.find((g) => g.gameSlug === req.params.gameId.toLowerCase());
    if (game) return res.status(200).json({ success: true, game });
    return res.status(500).json({ success: false, message: 'Failed to fetch game details' });
  }
};

// ============================================================
// 3. GET /api/games/:gameId/history
// ============================================================
export const getGameHistory = async (req, res) => {
  try {
    const { gameId } = req.params;
    const slugLower = gameId.toLowerCase();
    let game = null;

    if (mongoose.connection.readyState === 1) {
      if (mongoose.Types.ObjectId.isValid(gameId)) {
        game = await Game.findById(gameId).lean();
      }
      if (!game) {
        game = await Game.findOne({ gameSlug: slugLower }).lean();
      }
    }
    if (!game) {
      game = initialGamesCatalog.find(
        (g) => g.gameSlug === slugLower || g._id?.toString() === gameId
      );
    }

    if (!game) {
      return res.status(404).json({ success: false, message: 'Game not found' });
    }

    return res.status(200).json({
      success: true,
      gameName: game.gameName,
      gameSlug: game.gameSlug,
      history: game.history,
    });
  } catch (err) {
    const game = initialGamesCatalog.find((g) => g.gameSlug === req.params.gameId.toLowerCase());
    if (game) {
      return res.status(200).json({
        success: true,
        gameName: game.gameName,
        gameSlug: game.gameSlug,
        history: game.history,
      });
    }
    return res.status(500).json({ success: false, message: 'Failed to fetch game history' });
  }
};

// ============================================================
// 4. GET /api/games/:gameId/rules
// ============================================================
export const getGameRules = async (req, res) => {
  try {
    const { gameId } = req.params;
    const slugLower = gameId.toLowerCase();
    let game = null;

    if (mongoose.connection.readyState === 1) {
      if (mongoose.Types.ObjectId.isValid(gameId)) {
        game = await Game.findById(gameId).lean();
      }
      if (!game) {
        game = await Game.findOne({ gameSlug: slugLower }).lean();
      }
    }
    if (!game) {
      game = initialGamesCatalog.find(
        (g) => g.gameSlug === slugLower || g._id?.toString() === gameId
      );
    }

    if (!game) {
      return res.status(404).json({ success: false, message: 'Game not found' });
    }

    return res.status(200).json({
      success: true,
      gameName: game.gameName,
      rules: game.rules,
      tutorialSteps: game.tutorialSteps,
    });
  } catch (err) {
    const game = initialGamesCatalog.find((g) => g.gameSlug === req.params.gameId.toLowerCase());
    if (game) {
      return res.status(200).json({
        success: true,
        gameName: game.gameName,
        rules: game.rules,
        tutorialSteps: game.tutorialSteps,
      });
    }
    return res.status(500).json({ success: false, message: 'Failed to fetch game rules' });
  }
};

// ============================================================
// 5. POST /api/games/sessions
// ============================================================
export const createGameSession = async (req, res) => {
  try {
    const userId = req.user?._id || null;
    const user = req.user || { fullName: 'Explorer', profilePhoto: '' };
    const {
      gameSlug = 'chaturanga',
      gameMode = 'vs-ai-medium',
      difficulty = 'medium',
      roomCode,
    } = req.body;

    const normalizedSlug = gameSlug.toLowerCase();

    // Check game record
    let game = null;
    if (mongoose.connection.readyState === 1) {
      game = await Game.findOne({ gameSlug: normalizedSlug });
    }
    if (!game) {
      game = initialGamesCatalog.find((g) => g.gameSlug === normalizedSlug);
    }

    // Handle room matching for online-room
    if (gameMode === 'online-room' && roomCode) {
      let existingRoom = null;
      if (mongoose.connection.readyState === 1) {
        existingRoom = await GameSession.findOne({
          roomCode: roomCode.toUpperCase(),
          gameStatus: 'waiting',
        });
      }
      if (!existingRoom) {
        for (const s of inMemoryGameSessions.values()) {
          if (s.roomCode === roomCode.toUpperCase() && s.gameStatus === 'waiting') {
            existingRoom = s;
            break;
          }
        }
      }

      if (existingRoom && existingRoom.players.length === 1) {
        const role = normalizedSlug === 'pachisi' ? 'green' : (normalizedSlug === 'moksha-patam' ? 'silver' : 'black');
        existingRoom.players.push({
          userId,
          username: user.fullName || 'Challenger',
          profileImage: user.profilePhoto || '',
          role,
          isAI: false,
        });
        existingRoom.gameStatus = 'ongoing';
        await existingRoom.save();

        return res.status(200).json({
          success: true,
          message: 'Joined private room successfully',
          session: existingRoom,
        });
      }
    }

    // Initialize board state according to game type
    let initialBoard = null;
    let currentTurn = 'white';
    let players = [];
    const isVsAI = gameMode.startsWith('vs-ai');

    if (normalizedSlug === 'chaturanga') {
      initialBoard = createInitialBoard();
      currentTurn = 'white';
      players = [
        {
          userId,
          username: user.fullName || 'Explorer (White)',
          profileImage: user.profilePhoto || '',
          role: 'white',
          isAI: false,
        },
        {
          userId: null,
          username: isVsAI ? `Aryabhata AI (${difficulty.toUpperCase()})` : 'Player 2 (Black)',
          profileImage: '/assets/art-warrior.png',
          role: 'black',
          isAI: isVsAI,
        },
      ];
    } else if (normalizedSlug === 'pachisi') {
      initialBoard = createInitialPachisiBoard(2);
      currentTurn = 'red';
      players = [
        {
          userId,
          username: user.fullName || 'Explorer (Red)',
          profileImage: user.profilePhoto || '',
          role: 'red',
          isAI: false,
        },
        {
          userId: null,
          username: isVsAI ? `Chanakya AI (${difficulty.toUpperCase()})` : 'Player 2 (Green)',
          profileImage: '/assets/art-warrior.png',
          role: 'green',
          isAI: isVsAI,
        },
      ];
    } else if (normalizedSlug === 'moksha-patam') {
      initialBoard = createInitialMokshaBoard(2);
      currentTurn = 'gold';
      players = [
        {
          userId,
          username: user.fullName || 'Seeker (Gold)',
          profileImage: user.profilePhoto || '',
          role: 'gold',
          isAI: false,
        },
        {
          userId: null,
          username: isVsAI ? `Rishi AI (${difficulty.toUpperCase()})` : 'Player 2 (Silver)',
          profileImage: '/assets/art-warrior.png',
          role: 'silver',
          isAI: isVsAI,
        },
      ];
    } else {
      return res.status(400).json({ success: false, message: `Unsupported game: ${gameSlug}` });
    }

    const sessionData = {
      userId,
      gameId: game ? game._id : null,
      gameSlug: normalizedSlug,
      gameName: game ? game.gameName : (normalizedSlug === 'pachisi' ? 'Pachisi' : (normalizedSlug === 'moksha-patam' ? 'Moksha Patam' : 'Chaturanga')),
      roomCode: roomCode ? roomCode.toUpperCase() : undefined,
      players,
      gameMode,
      difficulty,
      currentTurn,
      boardState: initialBoard,
      moveHistory: [],
      capturedPieces: { white: [], black: [] },
      gameStatus: gameMode === 'online-room' ? 'waiting' : 'ongoing',
      startedAt: new Date(),
      playedAt: new Date(),
    };

    let session = null;
    if (mongoose.connection.readyState === 1) {
      try {
        session = await GameSession.create(sessionData);
      } catch (dbErr) {
        console.warn('[Game] Mongo save failed, falling back to in-memory session:', dbErr.message);
      }
    }
    if (!session) {
      const mockId = new mongoose.Types.ObjectId().toString();
      session = {
        _id: mockId,
        ...sessionData,
        createdAt: new Date(),
        updatedAt: new Date(),
        save: async function () {
          this.updatedAt = new Date();
          inMemoryGameSessions.set(this._id.toString(), this);
          return this;
        },
      };
      inMemoryGameSessions.set(mockId, session);
    } else {
      inMemoryGameSessions.set(session._id.toString(), session);
    }

    return res.status(201).json({
      success: true,
      message: 'Game session initialized',
      session,
    });
  } catch (err) {
    console.error('[Game Error - createGameSession]:', err);
    return res.status(500).json({ success: false, message: 'Failed to create game session' });
  }
};

// ============================================================
// 6. GET /api/games/sessions/:sessionId
// ============================================================
export const getGameSessionById = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = await findSession(sessionId);

    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    return res.status(200).json({ success: true, session });
  } catch (err) {
    console.error('[Game Error - getGameSessionById]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve game session' });
  }
};

// ============================================================
// 7. POST /api/games/sessions/:sessionId/move
// ============================================================
export const makeGameMove = async (req, res) => {
  try {
    const userId = req.user?._id || null;
    const { sessionId } = req.params;
    const { move, diceRoll } = req.body;

    const session = await findSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Game session not found' });
    }

    if (session.gameStatus !== 'ongoing' && session.gameStatus !== 'check') {
      return res.status(400).json({
        success: false,
        message: `Game is already ${session.gameStatus}. Start a new match to play again.`,
      });
    }

    const activeRole = session.currentTurn;

    // --------------------------------------------------------
    // A. CHATURANGA MOVE LOGIC
    // --------------------------------------------------------
    if (session.gameSlug === 'chaturanga') {
      const { from, to } = move || {};
      if (!from || !to) {
        return res.status(400).json({ success: false, message: 'Invalid move coordinates' });
      }

      const board = session.boardState;
      const piece = board[from.r]?.[from.c];

      if (!piece || piece.color !== activeRole) {
        return res.status(400).json({
          success: false,
          message: `Illegal move: No friendly ${activeRole} piece at (${from.r}, ${from.c})`,
        });
      }

      const legalMoves = getLegalMovesForPiece(board, from.r, from.c);
      const isLegal = legalMoves.some((m) => m.to.r === to.r && m.to.c === to.c);

      if (!isLegal) {
        return res.status(400).json({
          success: false,
          message: `Illegal move for ${piece.type} from (${from.r},${from.c}) to (${to.r},${to.c})`,
        });
      }

      // Execute Player Move
      const { board: nextBoard, captured } = makeMove(board, move);
      session.boardState = nextBoard;

      if (captured) {
        if (!session.capturedPieces) session.capturedPieces = { white: [], black: [] };
        if (activeRole === 'white') {
          session.capturedPieces.white.push(captured);
        } else {
          session.capturedPieces.black.push(captured);
        }
      }

      const moveNumber = session.moveHistory.length + 1;
      const moveEntry = {
        moveNumber,
        playerId: userId,
        playerRole: activeRole,
        from,
        to,
        piece: piece.type,
        capturedPiece: captured,
        notation: `${piece.type} to [${to.r},${to.c}]${captured ? ' x ' + captured : ''}`,
        timestamp: new Date(),
      };
      session.moveHistory.push(moveEntry);

      if (mongoose.connection.readyState === 1 && session._id && mongoose.Types.ObjectId.isValid(session._id)) {
        try {
          await GameMove.create({
            sessionId: session._id,
            playerId: userId,
            playerRole: activeRole,
            moveNumber,
            from,
            to,
            piece: piece.type,
            capturedPiece: captured,
            notation: moveEntry.notation,
          });
        } catch {
          // Ledger non-critical
        }
      }

      const oppRole = activeRole === 'white' ? 'black' : 'white';

      // 1. Victory condition: Captured enemy Raja
      if (captured === 'Raja') {
        session.gameStatus = 'checkmate';
        session.winner = userId;
        session.winnerRole = activeRole;
        session.completedAt = new Date();
        session.score = 100;
        session.result = 'win';
        session.pointsAwarded = 100;

        await session.save();
        if (userId) await recordGameCompletion(session, userId, true);

        return res.status(200).json({
          success: true,
          message: `Victory! ${activeRole} captured the enemy Raja!`,
          session,
          gameEnded: true,
          winner: activeRole,
        });
      }

      // 2. Victory condition: Bare King (Kakakashtha)
      if (isBareKing(nextBoard, oppRole)) {
        session.gameStatus = 'completed';
        session.winner = userId;
        session.winnerRole = activeRole;
        session.completedAt = new Date();
        session.score = 100;
        session.result = 'win';
        session.pointsAwarded = 100;

        await session.save();
        if (userId) await recordGameCompletion(session, userId, true);

        return res.status(200).json({
          success: true,
          message: `Victory! Kakakashtha (Bare King): ${oppRole}'s entire army has been captured!`,
          session,
          gameEnded: true,
          winner: activeRole,
        });
      }

      // Check if opponent is in check
      const oppInCheck = isKingInCheck(nextBoard, oppRole);
      session.gameStatus = oppInCheck ? 'check' : 'ongoing';

      // Switch turn
      session.currentTurn = oppRole;

      // Handle AI turn if playing vs AI
      let aiMoveResult = null;
      const isVsAI = session.gameMode.startsWith('vs-ai');
      if (isVsAI) {
        const aiMove = getAIMove(nextBoard, oppRole, session.difficulty);
        if (aiMove) {
          const { board: afterAIBoard, captured: aiCaptured } = makeMove(nextBoard, aiMove);
          session.boardState = afterAIBoard;

          if (aiCaptured) {
            session.capturedPieces[oppRole].push(aiCaptured);
          }

          const aiMoveNumber = session.moveHistory.length + 1;
          const aiMovingPiece = nextBoard[aiMove.from.r][aiMove.from.c];
          const aiEntry = {
            moveNumber: aiMoveNumber,
            playerId: null,
            playerRole: oppRole,
            from: aiMove.from,
            to: aiMove.to,
            piece: aiMovingPiece ? aiMovingPiece.type : 'Piece',
            capturedPiece: aiCaptured,
            notation: `AI ${aiMovingPiece?.type} to [${aiMove.to.r},${aiMove.to.c}]${aiCaptured ? ' x ' + aiCaptured : ''}`,
            timestamp: new Date(),
          };
          session.moveHistory.push(aiEntry);

          // Check if AI captured player's Raja
          if (aiCaptured === 'Raja') {
            session.gameStatus = 'checkmate';
            session.winner = null;
            session.winnerRole = oppRole;
            session.completedAt = new Date();
            session.result = 'loss';
            session.pointsAwarded = 25;

            await session.save();
            if (userId) await recordGameCompletion(session, userId, false);

            return res.status(200).json({
              success: true,
              message: 'AI captured your Raja. Defeat!',
              session,
              aiMove: aiEntry,
              gameEnded: true,
              winner: oppRole,
            });
          }

          // Check if AI achieved Bare King
          if (isBareKing(afterAIBoard, activeRole)) {
            session.gameStatus = 'completed';
            session.winner = null;
            session.winnerRole = oppRole;
            session.completedAt = new Date();
            session.result = 'loss';
            session.pointsAwarded = 25;

            await session.save();
            if (userId) await recordGameCompletion(session, userId, false);

            return res.status(200).json({
              success: true,
              message: 'AI achieved Kakakashtha (Bare King). Defeat!',
              session,
              aiMove: aiEntry,
              gameEnded: true,
              winner: oppRole,
            });
          }

          // Check if player is in check after AI move
          const userInCheck = isKingInCheck(afterAIBoard, activeRole);
          session.gameStatus = userInCheck ? 'check' : 'ongoing';
          session.currentTurn = activeRole;
          aiMoveResult = aiEntry;
        } else {
          // AI has no legal moves (stalemate)
          session.gameStatus = 'completed';
          session.winner = userId;
          session.winnerRole = activeRole;
          session.completedAt = new Date();
          session.result = 'win';
          session.pointsAwarded = 100;

          await session.save();
          if (userId) await recordGameCompletion(session, userId, true);

          return res.status(200).json({
            success: true,
            message: 'AI has no legal moves remaining. Victory by stalemate!',
            session,
            gameEnded: true,
            winner: activeRole,
          });
        }
      }

      await session.save();

      return res.status(200).json({
        success: true,
        message: 'Move executed successfully',
        session,
        aiMove: aiMoveResult,
      });
    }

    // --------------------------------------------------------
    // B. PACHISI MOVE LOGIC
    // --------------------------------------------------------
    if (session.gameSlug === 'pachisi') {
      const boardState = session.boardState;
      const diceValue = diceRoll || boardState.lastDiceRoll?.value || (Math.floor(Math.random() * 6) + 1);

      const validMoves = getValidPachisiMoves(boardState, activeRole, diceValue);
      const chosenMove = validMoves.find(
        (m) => m.tokenId === move?.tokenId && (m.action === move?.action || !move?.action)
      );

      if (!chosenMove) {
        return res.status(400).json({
          success: false,
          message: 'Illegal Pachisi move for token ' + move?.tokenId,
          validMoves,
        });
      }

      const { newBoard, captured, isWinner } = applyPachisiMove(boardState, activeRole, chosenMove);
      session.boardState = newBoard;

      const moveNumber = session.moveHistory.length + 1;
      const moveEntry = {
        moveNumber,
        playerId: userId,
        playerRole: activeRole,
        from: { step: chosenMove.fromStep },
        to: { step: chosenMove.toStep },
        piece: `Token ${chosenMove.tokenId + 1}`,
        capturedPiece: captured ? `${captured.color} token ${captured.tokenId + 1}` : null,
        notation: `${activeRole} moved token ${chosenMove.tokenId + 1} (${chosenMove.action}) by ${diceValue} steps${captured ? ' [Captured ' + captured.color + ']' : ''}`,
        timestamp: new Date(),
      };
      session.moveHistory.push(moveEntry);

      if (isWinner) {
        session.gameStatus = 'completed';
        session.winner = userId;
        session.winnerRole = activeRole;
        session.completedAt = new Date();
        session.score = 120;
        session.result = 'win';
        session.pointsAwarded = 120;

        await session.save();
        if (userId) await recordGameCompletion(session, userId, true);

        return res.status(200).json({
          success: true,
          message: `${activeRole} safely guided all tokens home to Char Koni! Victory!`,
          session,
          gameEnded: true,
          winner: activeRole,
        });
      }

      // Switch turn
      const colors = newBoard.activeColors || ['red', 'green'];
      const nextIndex = (colors.indexOf(activeRole) + 1) % colors.length;
      const nextRole = colors[nextIndex];
      session.currentTurn = nextRole;

      // Handle AI Turn if vs AI
      let aiMoveResult = null;
      const isVsAI = session.gameMode.startsWith('vs-ai');
      if (isVsAI && nextRole !== 'red') {
        const aiDice = rollDice();
        session.boardState.lastDiceRoll = aiDice;

        const aiMove = getPachisiAIMove(session.boardState, nextRole, aiDice.value);
        if (aiMove) {
          const { newBoard: afterAIBoard, captured: aiCap, isWinner: aiWon } = applyPachisiMove(
            session.boardState,
            nextRole,
            aiMove
          );
          session.boardState = afterAIBoard;

          const aiMoveNumber = session.moveHistory.length + 1;
          const aiEntry = {
            moveNumber: aiMoveNumber,
            playerId: null,
            playerRole: nextRole,
            from: { step: aiMove.fromStep },
            to: { step: aiMove.toStep },
            piece: `Token ${aiMove.tokenId + 1}`,
            notation: `AI ${nextRole} rolled ${aiDice.value} & moved token ${aiMove.tokenId + 1}${aiCap ? ' [Captured ' + aiCap.color + ']' : ''}`,
            timestamp: new Date(),
          };
          session.moveHistory.push(aiEntry);

          if (aiWon) {
            session.gameStatus = 'completed';
            session.winner = null;
            session.winnerRole = nextRole;
            session.completedAt = new Date();
            session.result = 'loss';
            session.pointsAwarded = 25;

            await session.save();
            if (userId) await recordGameCompletion(session, userId, false);

            return res.status(200).json({
              success: true,
              message: `AI (${nextRole}) escorted all tokens to Char Koni. Defeat!`,
              session,
              aiMove: aiEntry,
              gameEnded: true,
              winner: nextRole,
            });
          }

          session.currentTurn = activeRole;
          aiMoveResult = aiEntry;
        } else {
          session.currentTurn = activeRole;
        }
      }

      await session.save();

      return res.status(200).json({
        success: true,
        message: 'Pachisi move completed',
        session,
        aiMove: aiMoveResult,
      });
    }

    // --------------------------------------------------------
    // C. MOKSHA PATAM MOVE LOGIC
    // --------------------------------------------------------
    if (session.gameSlug === 'moksha-patam') {
      const diceValue = diceRoll || (move?.diceRoll ? Number(move.diceRoll) : rollMokshaDice());

      const { newBoard, from, to, eventType, eventDetail, isWinner } = applyMokshaMove(
        session.boardState,
        activeRole,
        diceValue
      );
      session.boardState = newBoard;

      let eventNote = '';
      if (eventType === 'ladder') {
        eventNote = ` [Ascended Ladder: ${eventDetail.virtue} (${eventDetail.meaning})]`;
      } else if (eventType === 'snake') {
        eventNote = ` [Fell to Snake: ${eventDetail.vice} (${eventDetail.meaning})]`;
      }

      const moveNumber = session.moveHistory.length + 1;
      const moveEntry = {
        moveNumber,
        playerId: userId,
        playerRole: activeRole,
        from: { square: from },
        to: { square: to },
        piece: activeRole === 'gold' ? 'Seeker (Gold)' : 'Seeker (Silver)',
        notation: `${activeRole} rolled ${diceValue}: ${from} → ${to}${eventNote}`,
        eventDetail,
        timestamp: new Date(),
      };
      session.moveHistory.push(moveEntry);

      if (isWinner) {
        session.gameStatus = 'completed';
        session.winner = userId;
        session.winnerRole = activeRole;
        session.completedAt = new Date();
        session.score = 150;
        session.result = 'win';
        session.pointsAwarded = 150;

        await session.save();
        if (userId) await recordGameCompletion(session, userId, true);

        return res.status(200).json({
          success: true,
          message: 'Attained Moksha! You have reached square 100 and escaped Samsara!',
          session,
          gameEnded: true,
          winner: activeRole,
        });
      }

      // Switch turn
      const oppRole = activeRole === 'gold' ? 'silver' : 'gold';
      session.currentTurn = oppRole;

      // AI turn if vs AI
      let aiMoveResult = null;
      const isVsAI = session.gameMode.startsWith('vs-ai');
      if (isVsAI) {
        const aiDice = rollMokshaDice();
        const aiRes = applyMokshaMove(session.boardState, oppRole, aiDice);
        session.boardState = aiRes.newBoard;

        let aiEventNote = '';
        if (aiRes.eventType === 'ladder') {
          aiEventNote = ` [AI climbed ${aiRes.eventDetail.virtue}]`;
        } else if (aiRes.eventType === 'snake') {
          aiEventNote = ` [AI bit by ${aiRes.eventDetail.vice}]`;
        }

        const aiMoveNumber = session.moveHistory.length + 1;
        const aiEntry = {
          moveNumber: aiMoveNumber,
          playerId: null,
          playerRole: oppRole,
          from: { square: aiRes.from },
          to: { square: aiRes.to },
          piece: 'Rishi AI (Silver)',
          notation: `AI rolled ${aiDice}: ${aiRes.from} → ${aiRes.to}${aiEventNote}`,
          eventDetail: aiRes.eventDetail,
          timestamp: new Date(),
        };
        session.moveHistory.push(aiEntry);

        if (aiRes.isWinner) {
          session.gameStatus = 'completed';
          session.winner = null;
          session.winnerRole = oppRole;
          session.completedAt = new Date();
          session.result = 'loss';
          session.pointsAwarded = 30;

          await session.save();
          if (userId) await recordGameCompletion(session, userId, false);

          return res.status(200).json({
            success: true,
            message: 'Rishi AI attained Moksha at square 100. Match concluded!',
            session,
            aiMove: aiEntry,
            gameEnded: true,
            winner: oppRole,
          });
        }

        session.currentTurn = activeRole;
        aiMoveResult = aiEntry;
      }

      await session.save();

      return res.status(200).json({
        success: true,
        message: 'Moksha Patam move completed',
        session,
        aiMove: aiMoveResult,
      });
    }

    return res.status(400).json({ success: false, message: 'Invalid game slug' });
  } catch (err) {
    console.error('[Game Error - makeGameMove]:', err);
    return res.status(500).json({ success: false, message: 'Failed to process game move', error: err.message });
  }
};

// ============================================================
// 8. POST /api/games/sessions/:sessionId/undo
// ============================================================
export const undoGameMove = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = await findSession(sessionId);

    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    if (!session.moveHistory || session.moveHistory.length === 0) {
      return res.status(400).json({ success: false, message: 'No moves to undo' });
    }

    const isVsAI = session.gameMode.startsWith('vs-ai');
    const stepsToUndo = isVsAI ? Math.min(2, session.moveHistory.length) : 1;
    const remainingCount = Math.max(0, session.moveHistory.length - stepsToUndo);

    // 1. CHATURANGA UNDO
    if (session.gameSlug === 'chaturanga') {
      let replayBoard = createInitialBoard();
      const whiteCaptured = [];
      const blackCaptured = [];

      for (let i = 0; i < remainingCount; i++) {
        const m = session.moveHistory[i];
        const res = makeMove(replayBoard, { from: m.from, to: m.to });
        replayBoard = res.board;
        if (res.captured) {
          if (m.playerRole === 'white') whiteCaptured.push(res.captured);
          else blackCaptured.push(res.captured);
        }
      }

      session.boardState = replayBoard;
      session.moveHistory = session.moveHistory.slice(0, remainingCount);
      session.capturedPieces = { white: whiteCaptured, black: blackCaptured };
      session.currentTurn = remainingCount % 2 === 0 ? 'white' : 'black';
      session.gameStatus = 'ongoing';
      session.winner = null;
      session.winnerRole = null;
      session.result = null;
    }
    // 2. PACHISI UNDO
    else if (session.gameSlug === 'pachisi') {
      let replayBoard = createInitialPachisiBoard(session.boardState.playerCount || 2);

      for (let i = 0; i < remainingCount; i++) {
        const m = session.moveHistory[i];
        if (m.from && m.to) {
          const tokenId = parseInt(m.piece.replace('Token ', '')) - 1;
          const action = m.from.step === -1 ? 'spawn' : (m.to.step === 73 ? 'home' : 'move');
          const moveObj = { tokenId, action, fromStep: m.from.step, toStep: m.to.step };
          const res = applyPachisiMove(replayBoard, m.playerRole, moveObj);
          replayBoard = res.newBoard;
        }
      }

      session.boardState = replayBoard;
      session.moveHistory = session.moveHistory.slice(0, remainingCount);
      session.currentTurn = remainingCount % 2 === 0 ? 'red' : 'green';
      session.gameStatus = 'ongoing';
      session.winner = null;
      session.winnerRole = null;
      session.result = null;
    }
    // 3. MOKSHA PATAM UNDO
    else if (session.gameSlug === 'moksha-patam') {
      let replayBoard = createInitialMokshaBoard(2);

      for (let i = 0; i < remainingCount; i++) {
        const m = session.moveHistory[i];
        if (m.notation) {
          // Replay position directly
          replayBoard.players[m.playerRole].position = m.to.square;
        }
      }

      session.boardState = replayBoard;
      session.moveHistory = session.moveHistory.slice(0, remainingCount);
      session.currentTurn = remainingCount % 2 === 0 ? 'gold' : 'silver';
      session.gameStatus = 'ongoing';
      session.winner = null;
      session.winnerRole = null;
      session.result = null;
    }

    await session.save();

    return res.status(200).json({
      success: true,
      message: 'Previous move successfully undone',
      session,
    });
  } catch (err) {
    console.error('[Game Error - undoGameMove]:', err);
    return res.status(500).json({ success: false, message: 'Failed to undo move' });
  }
};

// ============================================================
// 9. POST /api/games/sessions/:sessionId/resign
// ============================================================
export const resignGame = async (req, res) => {
  try {
    const userId = req.user?._id || null;
    const { sessionId } = req.params;

    const session = await findSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    if (session.gameStatus === 'completed' || session.gameStatus === 'resigned') {
      return res.status(400).json({ success: false, message: 'Game has already ended' });
    }

    let player = session.players.find((p) => p.userId && userId && p.userId.toString() === userId.toString());
    if (!player) player = session.players[0];

    const resigningRole = player ? player.role : session.currentTurn;
    const winningRole = resigningRole === 'white' ? 'black' : (resigningRole === 'red' ? 'green' : (resigningRole === 'gold' ? 'silver' : 'opponent'));

    session.gameStatus = 'resigned';
    session.winnerRole = winningRole;
    session.completedAt = new Date();
    session.result = 'loss';
    session.pointsAwarded = 10;

    await session.save();
    if (userId) {
      await recordGameCompletion(session, userId, false);
    }

    return res.status(200).json({
      success: true,
      message: `${resigningRole} conceded the match. Victory awarded to ${winningRole}.`,
      session,
    });
  } catch (err) {
    console.error('[Game Error - resignGame]:', err);
    return res.status(500).json({ success: false, message: 'Failed to resign match' });
  }
};

// ============================================================
// 10. POST /api/games/sessions/:sessionId/complete
// ============================================================
export const completeGame = async (req, res) => {
  try {
    const userId = req.user?._id || null;
    const { sessionId } = req.params;

    const session = await findSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    if (session.gameStatus === 'completed') {
      return res.status(200).json({
        success: true,
        message: 'Game already marked as completed',
        session,
      });
    }

    session.gameStatus = 'completed';
    session.completedAt = new Date();
    await session.save();

    if (userId) {
      const isWinner = session.winner && session.winner.toString() === userId.toString();
      await recordGameCompletion(session, userId, isWinner);
    }

    return res.status(200).json({
      success: true,
      message: 'Game recorded as completed',
      session,
    });
  } catch (err) {
    console.error('[Game Error - completeGame]:', err);
    return res.status(500).json({ success: false, message: 'Failed to complete game' });
  }
};

// ============================================================
// 11. GET /api/games/stats/me
// ============================================================
export const getMyGameStats = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      return res.status(200).json({
        success: true,
        stats: null,
        authenticated: false,
      });
    }

    const stats = await ensureUserGameStats(userId, req.user);
    if (!stats) {
      return res.status(200).json({
        success: true,
        stats: null,
        authenticated: true,
      });
    }

    // Dynamic rank computation
    if (mongoose.connection.readyState === 1) {
      try {
        const rankAbove = await GameStats.countDocuments({ totalPoints: { $gt: stats.totalPoints } });
        stats.rank = rankAbove + 1;
        await stats.save();
      } catch {
        // Continue
      }
    } else {
      let rank = 1;
      for (const other of inMemoryUserStats.values()) {
        if (other.totalPoints > stats.totalPoints) rank++;
      }
      stats.rank = rank;
    }

    return res.status(200).json({
      success: true,
      stats,
      authenticated: true,
    });
  } catch (err) {
    console.warn('[Game Error - getMyGameStats]:', err.message);
    return res.status(200).json({ success: true, stats: null });
  }
};

// ============================================================
// 12. GET /api/games/leaderboard
// ============================================================
export const getLeaderboard = async (req, res) => {
  try {
    const leaderboardList = [];

    // 1. Fetch from Mongo if connected
    if (mongoose.connection.readyState === 1) {
      try {
        const statsList = await GameStats.find({})
          .populate('userId', 'fullName profilePhoto email')
          .sort({ totalPoints: -1, gamesWon: -1 })
          .limit(20)
          .lean();

        statsList
          .filter((s) => s.userId)
          .forEach((s) => {
            leaderboardList.push({
              userId: s.userId._id,
              username: s.userId.fullName || 'Bharat Explorer',
              profilePhoto: s.userId.profilePhoto || '',
              totalPoints: s.totalPoints || 0,
              gamesWon: s.gamesWon || 0,
              totalGames: s.totalGames || 0,
              chaturangaWins: s.chaturangaWins || 0,
              pachisiWins: s.pachisiWins || 0,
              mokshaPatamWins: s.mokshaPatamWins || 0,
            });
          });
      } catch (dbErr) {
        console.warn('[Leaderboard DB warning]:', dbErr.message);
      }
    }

    // 2. Include in-memory users if not already present
    for (const memStat of inMemoryUserStats.values()) {
      if (!leaderboardList.some((e) => String(e.userId) === String(memStat.userId))) {
        leaderboardList.push({
          userId: memStat.userId,
          username: memStat.username || 'Bharat Explorer',
          profilePhoto: memStat.profilePhoto || '',
          totalPoints: memStat.totalPoints || 0,
          gamesWon: memStat.gamesWon || 0,
          totalGames: memStat.totalGames || 0,
          chaturangaWins: memStat.chaturangaWins || 0,
          pachisiWins: memStat.pachisiWins || 0,
          mokshaPatamWins: memStat.mokshaPatamWins || 0,
        });
      }
    }

    // Sort descending by points
    leaderboardList.sort((a, b) => b.totalPoints - a.totalPoints || b.gamesWon - a.gamesWon);

    const rankedLeaderboard = leaderboardList.map((entry, idx) => ({
      ...entry,
      rank: idx + 1,
    }));

    return res.status(200).json({
      success: true,
      count: rankedLeaderboard.length,
      leaderboard: rankedLeaderboard,
    });
  } catch (err) {
    console.warn('[Game Error - getLeaderboard]:', err.message);
    return res.status(200).json({ success: true, count: 0, leaderboard: [] });
  }
};

// ============================================================
// 13. GET /api/games/leaderboard/:gameId
// ============================================================
export const getGameLeaderboard = async (req, res) => {
  try {
    const { gameId } = req.params;
    const slug = gameId.toLowerCase();

    let winKey = 'chaturangaWins';
    if (slug === 'pachisi') winKey = 'pachisiWins';
    else if (slug === 'moksha-patam') winKey = 'mokshaPatamWins';

    const list = [];
    if (mongoose.connection.readyState === 1) {
      try {
        const statsList = await GameStats.find({})
          .populate('userId', 'fullName profilePhoto email')
          .sort({ [winKey]: -1, totalPoints: -1 })
          .limit(20)
          .lean();

        statsList
          .filter((s) => s.userId)
          .forEach((s) => {
            list.push({
              userId: s.userId._id,
              username: s.userId.fullName || 'Bharat Explorer',
              profilePhoto: s.userId.profilePhoto || '',
              gameWins: s[winKey] || 0,
              totalPoints: s.totalPoints || 0,
            });
          });
      } catch (err) {
        console.warn('[GameLeaderboard DB]:', err.message);
      }
    }

    for (const memStat of inMemoryUserStats.values()) {
      if (!list.some((e) => String(e.userId) === String(memStat.userId))) {
        list.push({
          userId: memStat.userId,
          username: memStat.username || 'Bharat Explorer',
          profilePhoto: memStat.profilePhoto || '',
          gameWins: memStat[winKey] || 0,
          totalPoints: memStat.totalPoints || 0,
        });
      }
    }

    list.sort((a, b) => b.gameWins - a.gameWins || b.totalPoints - a.totalPoints);
    const ranked = list.map((item, idx) => ({ ...item, rank: idx + 1 }));

    return res.status(200).json({
      success: true,
      gameSlug: slug,
      leaderboard: ranked,
    });
  } catch (err) {
    console.warn('[Game Error - getGameLeaderboard]:', err.message);
    return res.status(200).json({ success: true, count: 0, leaderboard: [] });
  }
};

// ============================================================
// Internal Helper: Record Game Completion & Award Achievements
// ============================================================
const recordGameCompletion = async (session, userId, isWon) => {
  try {
    if (!userId) return;
    const stats = await ensureUserGameStats(userId);
    if (!stats) return;

    // Prevent duplicate recording of the same session
    const sessionIdStr = session._id ? session._id.toString() : '';
    const alreadyRecorded = stats.recentGames.some(
      (rg) => rg.sessionId && rg.sessionId.toString() === sessionIdStr
    );
    if (alreadyRecorded) return;

    stats.totalGames = (stats.totalGames || 0) + 1;
    const pointsAwarded = isWon ? 100 : 25;

    if (isWon) {
      stats.gamesWon = (stats.gamesWon || 0) + 1;
      stats.currentStreak = (stats.currentStreak || 0) + 1;
      if (stats.currentStreak > (stats.bestStreak || 0)) {
        stats.bestStreak = stats.currentStreak;
      }
      if (session.gameSlug === 'chaturanga') {
        stats.chaturangaWins = (stats.chaturangaWins || 0) + 1;
      } else if (session.gameSlug === 'pachisi') {
        stats.pachisiWins = (stats.pachisiWins || 0) + 1;
      } else if (session.gameSlug === 'moksha-patam') {
        stats.mokshaPatamWins = (stats.mokshaPatamWins || 0) + 1;
      }
    } else {
      stats.gamesLost = (stats.gamesLost || 0) + 1;
      stats.currentStreak = 0;
    }

    stats.totalPoints = (stats.totalPoints || 0) + pointsAwarded;

    // Add to recentGames ledger
    const oppPlayer = session.players?.find((p) => p.userId?.toString() !== userId.toString());
    stats.recentGames.unshift({
      sessionId: session._id,
      gameSlug: session.gameSlug,
      gameName: session.gameName,
      opponentName: oppPlayer ? oppPlayer.username : 'AI Opponent',
      result: isWon ? 'won' : 'lost',
      pointsEarned: pointsAwarded,
      playedAt: new Date(),
    });

    if (stats.recentGames.length > 10) {
      stats.recentGames = stats.recentGames.slice(0, 10);
    }

    await stats.save();

    // Unlock achievements in DB if connected
    if (mongoose.connection.readyState === 1) {
      try {
        if (stats.totalGames >= 1) {
          await Achievement.findOneAndUpdate(
            { userId, title: 'Chaturanga Beginner' },
            { $set: { unlocked: true, unlockedAt: new Date() } },
            { upsert: false }
          );
        }
        if (stats.chaturangaWins >= 1) {
          await Achievement.findOneAndUpdate(
            { userId, title: 'Strategic Thinker' },
            { $set: { unlocked: true, unlockedAt: new Date() } },
            { upsert: false }
          );
        }
        if (stats.pachisiWins >= 1) {
          await Achievement.findOneAndUpdate(
            { userId, title: 'Pachisi Champion' },
            { $set: { unlocked: true, unlockedAt: new Date() } },
            { upsert: false }
          );
        }
        if (stats.mokshaPatamWins >= 1) {
          await Achievement.findOneAndUpdate(
            { userId, title: 'Moksha Seeker' },
            { $set: { unlocked: true, unlockedAt: new Date() } },
            { upsert: false }
          );
        }
      } catch {
        // Non-critical achievement unlock error
      }
    }
  } catch (err) {
    console.warn('[Record Game Completion Warning]:', err.message);
  }
};
