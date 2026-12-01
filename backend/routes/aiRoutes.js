import express from 'express';
import {
  questGuideAI,
  getQuestGuideHistory,
  clearQuestGuideHistory,
} from '../controllers/aiController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Optional authentication middleware: attaches req.user if a valid token is present
const optionalAuth = async (req, res, next) => {
  if (
    (req.cookies && req.cookies.token) ||
    (req.headers.authorization && req.headers.authorization.startsWith('Bearer '))
  ) {
    try {
      await verifyToken(req, res, () => next());
      return;
    } catch {
      // Continue as unauthenticated guest
    }
  }
  next();
};

// 1. Submit message to AI Quest Guide
router.post('/quest-guide', optionalAuth, questGuideAI);

// 2. Load stored session history for logged-in user
router.get('/quest-guide/history', optionalAuth, getQuestGuideHistory);

// 3. Clear session history for logged-in user
router.delete('/quest-guide/history', optionalAuth, clearQuestGuideHistory);

export default router;
