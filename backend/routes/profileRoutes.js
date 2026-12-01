import express from 'express';
import {
  getMyProfile,
  updateMyProfile,
  uploadProfilePhoto,
  removeProfilePhoto,
  changePassword,
  getProfileStatistics,
  getProfileAchievements,
  getProfileActivity,
  getProfileLearningProgress,
  getSavedItems,
  addSavedItem,
  removeSavedItem,
  getProfileSettings,
  updateProfileSettings,
} from '../controllers/profileController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { handleProfilePhotoUpload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// All Profile & Account endpoints are strictly protected by JWT
router.use(verifyToken);

// Core profile
router.get('/me', getMyProfile);
router.put('/me', updateMyProfile);

// Profile photo management
router.post('/upload-photo', handleProfilePhotoUpload, uploadProfilePhoto);
router.delete('/photo', removeProfilePhoto);

// Security
router.put('/change-password', changePassword);

// Statistics & Journey
router.get('/statistics', getProfileStatistics);
router.get('/achievements', getProfileAchievements);
router.get('/activity', getProfileActivity);
router.get('/learning-progress', getProfileLearningProgress);

// Saved items
router.get('/saved-items', getSavedItems);
router.post('/saved-items', addSavedItem);
router.delete('/saved-items/:id', removeSavedItem);

// Settings & Preferences
router.get('/settings', getProfileSettings);
router.put('/settings', updateProfileSettings);

export default router;
