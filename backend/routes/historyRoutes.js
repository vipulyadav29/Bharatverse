import express from 'express';
import {
  getTimeline,
  getHistoricalPeriodBySlug,
  submitPeriodQuiz,
  togglePeriodBookmark,
  getPeriodBookmarkStatus,
  getTopics,
  getTopicById,
  getStories,
  getStoryById,
} from '../controllers/historyController.js';
import { verifyToken, verifyOptionalToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Timeline & Historical Periods
router.get('/timeline', getTimeline);
router.get('/periods/:slug', verifyOptionalToken, getHistoricalPeriodBySlug);
router.post('/periods/:slug/quiz', verifyOptionalToken, submitPeriodQuiz);
router.post('/periods/:slug/bookmark', verifyToken, togglePeriodBookmark);
router.get('/periods/:slug/bookmark-status', verifyOptionalToken, getPeriodBookmarkStatus);

// Topics & Stories
router.get('/topics', getTopics);
router.get('/topics/:id', getTopicById);
router.get('/stories', getStories);
router.get('/stories/:id', getStoryById);

export default router;
