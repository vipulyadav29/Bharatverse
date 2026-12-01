import express from 'express';
import { verifyToken, requireStudent } from '../middleware/authMiddleware.js';
import { handleProfilePhotoUpload } from '../middleware/uploadMiddleware.js';
import {
  getDashboardOverview,
  getContinueLearning,
  getRecommendations,
  getRecentActivity,
  getCategoryProgress,
  getUpcomingQuizzes,
  getAchievements,
  getMissions,
  getEvents,
  updateProfilePhoto,
  completeLessonAction,
  submitQuizAction,
  registerEventAction,
  getLeaderboard,
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from '../controllers/dashboardController.js';

const router = express.Router();

// All dashboard endpoints require valid student authentication session
router.use(verifyToken);
router.use(requireStudent);

// 1. Dashboard Overview
router.get('/overview', getDashboardOverview);

// 2. Continue Learning
router.get('/continue-learning', getContinueLearning);

// 3. Recommended for You
router.get('/recommendations', getRecommendations);

// 4. Recent Activity
router.get('/activity', getRecentActivity);

// 5. Category-wise Learning Progress
router.get('/progress', getCategoryProgress);

// 6. Upcoming Quizzes
router.get('/quizzes', getUpcomingQuizzes);

// 7. Achievements & Badges
router.get('/achievements', getAchievements);

// 8. BharatQuest Missions
router.get('/missions', getMissions);

// 9. Events & Updates
router.get('/events', getEvents);

// 10. Leaderboard
router.get('/leaderboard', getLeaderboard);

// 11. Notifications
router.get('/notifications', getNotifications);
router.put('/notifications/read-all', markAllNotificationsAsRead);
router.post('/notifications/read-all', markAllNotificationsAsRead);
router.put('/notifications/:id/read', markNotificationAsRead);
router.post('/notifications/:id/read', markNotificationAsRead);

// 12. Profile Photo Upload
router.post('/profile/photo', handleProfilePhotoUpload, updateProfilePhoto);

// 13. Interactive Actions
router.post('/lessons/complete', completeLessonAction);
router.post('/quizzes/submit', submitQuizAction);
router.post('/events/:id/register', registerEventAction);

// Compatibility aliases for /me and /stats
router.get('/me', getDashboardOverview);
router.get('/stats', getDashboardOverview);

export default router;
