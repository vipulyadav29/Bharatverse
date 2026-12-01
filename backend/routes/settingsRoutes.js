import express from 'express';
import {
  getSettings,
  updateProfile,
  updatePreferences,
  updateNotifications,
  updatePrivacy,
  changePassword,
  exportUserData,
  logoutAllSessions,
  deleteAccount,
} from '../controllers/settingsController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All settings routes are protected by JWT authentication
router.use(verifyToken);

// 1. GET /api/settings
router.get('/', getSettings);

// 2. PUT /api/settings/profile
router.put('/profile', updateProfile);

// 3. PUT /api/settings/preferences
router.put('/preferences', updatePreferences);

// 4. PUT /api/settings/notifications
router.put('/notifications', updateNotifications);

// 5. PUT /api/settings/privacy
router.put('/privacy', updatePrivacy);

// 6. PUT /api/settings/password
router.put('/password', changePassword);

// 7. GET /api/settings/export
router.get('/export', exportUserData);

// 8. POST /api/settings/logout-all
router.post('/logout-all', logoutAllSessions);

// 9. DELETE /api/settings/account
router.delete('/account', deleteAccount);

export default router;
