import express from 'express';
import {
  getGames,
  getGameHealth,
  getGameById,
  getGameHistory,
  getGameRules,
  createGameSession,
  getGameSessionById,
  makeGameMove,
  undoGameMove,
  resignGame,
  completeGame,
  getMyGameStats,
  getLeaderboard,
  getGameLeaderboard,
} from '../controllers/gameController.js';
import { verifyOptionalToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public game catalog & information
router.get('/', getGames);
router.get('/health', getGameHealth);
router.get('/leaderboard', getLeaderboard);
router.get('/leaderboard/:gameId', getGameLeaderboard);
router.get('/:gameId/history', getGameHistory);
router.get('/:gameId/rules', getGameRules);
router.get('/:gameId', getGameById);

// Gameplay session routes (Supports both authenticated users and guest explorer play)
router.use(verifyOptionalToken);

router.get('/stats/me', getMyGameStats);
router.post('/sessions', createGameSession);
router.get('/sessions/:sessionId', getGameSessionById);
router.post('/sessions/:sessionId/move', makeGameMove);
router.post('/sessions/:sessionId/undo', undoGameMove);
router.post('/sessions/:sessionId/resign', resignGame);
router.post('/sessions/:sessionId/complete', completeGame);

export default router;
