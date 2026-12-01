import express from 'express';
import { 
  registerUser, 
  loginUser, 
  logoutUser,
  verifySession,
  refreshSession,
  recordActivity,
  forgotPassword,
  verifyResetOtp,
  resetPassword,
  googleAuth,
  googleAuthCallback,
  githubAuth,
  githubAuthCallback,
} from '../controllers/authController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { handleProfilePhotoUpload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Registration endpoint (supports multipart/form-data profile photo or JSON)
router.post('/register', handleProfilePhotoUpload, registerUser);

// Login endpoint
router.post('/login', loginUser);

// Logout endpoint
router.post('/logout', logoutUser);

// Session verification endpoints (validate JWT and return current user profile)
router.get('/verify', verifyToken, verifySession);
router.get('/me', verifyToken, verifySession);

// Refresh token endpoint
router.post('/refresh', refreshSession);

// User activity / stay logged in heartbeat endpoints
router.post('/activity', verifyToken, recordActivity);
router.post('/ping', verifyToken, recordActivity);

// Forgot Password & OTP verification endpoints
router.post('/forgot-password', forgotPassword);
router.post('/verify-reset-otp', verifyResetOtp);
router.post('/reset-password', resetPassword);

// Google OAuth 2.0 endpoints
router.get('/google', googleAuth);
router.get('/google/callback', googleAuthCallback);

// GitHub OAuth endpoints
router.get('/github', githubAuth);
router.get('/github/callback', githubAuthCallback);

export default router;
