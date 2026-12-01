import express from 'express';
import {
  getQuizQuestions,
  submitQuiz,
  getQuizPerformance,
  resetQuizPerformance,
} from '../controllers/quizController.js';
import { verifyToken, verifyOptionalToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/questions', verifyOptionalToken, getQuizQuestions);
router.post('/submit', verifyToken, submitQuiz);
router.get('/performance', verifyToken, getQuizPerformance);
router.post('/reset', verifyToken, resetQuizPerformance);
router.delete('/reset', verifyToken, resetQuizPerformance);

export default router;
