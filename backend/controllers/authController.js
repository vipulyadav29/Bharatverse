import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User, { permittedInterests } from '../models/User.js';
import Session from '../models/Session.js';
import {
  createSessionForUser,
  setSessionCookies,
  clearSessionCookies,
} from '../utils/sessionHelper.js';
import PasswordResetOtp from '../models/PasswordResetOtp.js';
import LearningProgress from '../models/LearningProgress.js';
import Achievement, { DEFAULT_BADGES } from '../models/Achievement.js';
import Notification from '../models/Notification.js';
import { sendPasswordResetEmail, checkOtpRateLimit, recordOtpSent } from '../utils/emailService.js';
import { saveProfileImage } from '../config/cloudinary.js';

// Helper to initialize fresh progress & achievements for newly registered/logged-in student
export const initializeStudentData = async (userId) => {
  try {
    // 1. Initialize Learning Progress with 0 XP, 0 Quests, 0% Progress if not present
    let progress = await LearningProgress.findOne({ userId });
    if (!progress) {
      progress = await LearningProgress.create({
        userId,
        totalXP: 0,
        learningProgressPercentage: 0,
        questsCompleted: 0,
        activeModules: [],
      });
    }

    // 2. Initialize default achievement badges with unlocked = false
    const existingAchievements = await Achievement.find({ userId });
    if (existingAchievements.length === 0) {
      const achievementsToCreate = DEFAULT_BADGES.map((b) => ({
        userId,
        badgeId: b.badgeId,
        title: b.title,
        description: b.description,
        category: b.category,
        icon: b.icon,
        unlocked: false,
        unlockedAt: null,
      }));
      await Achievement.insertMany(achievementsToCreate);
    }

    // 3. Initialize default notifications if not present
    const notifCount = await Notification.countDocuments({ userId });
    if (notifCount === 0) {
      await Notification.insertMany([
        {
          userId,
          title: 'Welcome to BharatVerse!',
          description: 'Your personalized historical learning portal has been prepared.',
          type: 'system',
          isRead: false,
          link: '/dashboard',
        },
        {
          userId,
          title: 'Mauryan Quest Available',
          description: 'Embark on the Emperor Ashoka quest and unlock the Quest Champion badge.',
          type: 'quest',
          isRead: false,
          link: '/bharatquest',
        },
        {
          userId,
          title: 'Vedic Civilization Quiz Ready',
          description: 'Test your knowledge on ancient Indian Vedic traditions and earn 50 XP.',
          type: 'quiz',
          isRead: false,
          link: '/learn-history',
        },
      ]);
    }
  } catch (initErr) {
    console.error('[Student Init Data Error]:', initErr);
  }
};

// Regular expressions for validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

export const registerUser = async (req, res) => {
  try {
    const { 
      fullName, 
      email, 
      password, 
      confirmPassword, 
      dateOfBirth, 
      interest, 
      acceptedTerms,
      role 
    } = req.body;

    // 1. Check for unauthorized Admin registration attempt
    if (role === 'admin' || (req.body.userType && req.body.userType.toLowerCase() === 'admin')) {
      return res.status(403).json({
        success: false,
        message: 'Security Notice: Administrator accounts cannot be created via public registration. Please contact the BharatVerse administrative authority for provisioning.',
      });
    }

    // 2. Validate Full Name
    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({
        success: false,
        field: 'fullName',
        message: 'Full name is required.',
      });
    }
    const cleanFullName = fullName.trim();
    if (cleanFullName.length < 3 || cleanFullName.length > 60) {
      return res.status(400).json({
        success: false,
        field: 'fullName',
        message: 'Full name must be between 3 and 60 characters.',
      });
    }

    // 3. Validate Email Address
    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        success: false,
        field: 'email',
        message: 'Email address is required.',
      });
    }
    const cleanEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        field: 'email',
        message: 'Please enter a valid email address.',
      });
    }

    // 4. Validate Password & Strength
    if (!password || typeof password !== 'string') {
      return res.status(400).json({
        success: false,
        field: 'password',
        message: 'Password is required.',
      });
    }
    if (!PASSWORD_REGEX.test(password)) {
      return res.status(400).json({
        success: false,
        field: 'password',
        message: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.',
      });
    }

    // 5. Verify Password Confirmation (never persisted)
    if (!confirmPassword) {
      return res.status(400).json({
        success: false,
        field: 'confirmPassword',
        message: 'Please confirm your password.',
      });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        field: 'confirmPassword',
        message: 'Passwords do not match.',
      });
    }

    // 6. Validate Date of Birth & Minimum Age (13 years)
    if (!dateOfBirth) {
      return res.status(400).json({
        success: false,
        field: 'dateOfBirth',
        message: 'Date of birth is required.',
      });
    }
    const dob = new Date(dateOfBirth);
    if (isNaN(dob.getTime())) {
      return res.status(400).json({
        success: false,
        field: 'dateOfBirth',
        message: 'Please enter a valid date of birth.',
      });
    }
    const now = new Date();
    if (dob > now) {
      return res.status(400).json({
        success: false,
        field: 'dateOfBirth',
        message: 'Date of birth cannot be a future date.',
      });
    }
    // Calculate age
    let age = now.getFullYear() - dob.getFullYear();
    const m = now.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
      age--;
    }
    if (age < 13) {
      return res.status(400).json({
        success: false,
        field: 'dateOfBirth',
        message: 'You must be at least 13 years old to register on BharatVerse.',
      });
    }

    // 7. Validate Primary Interest
    if (!interest || !permittedInterests.includes(interest)) {
      return res.status(400).json({
        success: false,
        field: 'interest',
        message: `Please select a valid interest from: ${permittedInterests.join(', ')}`,
      });
    }

    // 8. Validate Terms & Conditions
    if (acceptedTerms !== true && acceptedTerms !== 'true') {
      return res.status(400).json({
        success: false,
        field: 'acceptedTerms',
        message: 'You must agree to the Terms & Conditions and Privacy Policy.',
      });
    }

    // 9. Check for Duplicate Email
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        field: 'email',
        message: 'An account with this email address already exists. Please login instead.',
      });
    }

    // 10. Hash Password securely using bcrypt
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 11. Handle Profile Photo Upload (if provided)
    let profileImageUrl = '';
    let profilePhotoPublicId = '';
    if (req.file) {
      const uploadRes = await saveProfileImage(req.file);
      profileImageUrl = uploadRes.url;
      profilePhotoPublicId = uploadRes.publicId;
    }

    // 12. Create & Persist User Document in MongoDB
    // Note: confirmPassword is intentionally excluded
    const newUser = new User({
      fullName: cleanFullName,
      username: cleanFullName,
      email: cleanEmail,
      password: hashedPassword,
      dateOfBirth: dob,
      interest,
      interests: [interest],
      role: 'student', // Strictly enforced default role for public registration
      acceptedTerms: true,
      termsAcceptedAt: new Date(),
      profileImage: profileImageUrl,
      profilePhotoPublicId,
    });

    await newUser.save();

    // Initialize initial student metrics (0 XP, 0 quests, 0% progress, 0 unlocked badges)
    await initializeStudentData(newUser._id);

    // 13. Return Sanitized Response (No passwords or hash returned)
    return res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to BharatVerse.',
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        username: newUser.username || newUser.fullName,
        email: newUser.email,
        role: newUser.role,
        interest: newUser.interest,
        profileImage: newUser.profileImage || '',
        profilePhoto: newUser.profileImage || '',
        profilePhotoPublicId: newUser.profilePhotoPublicId || '',
        createdAt: newUser.createdAt,
      },
    });
  } catch (error) {
    console.error('[Register Controller Error]:', error);

    // Handle Mongo duplicate key error if race condition occurs
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        field: 'email',
        message: 'An account with this email address already exists. Please login instead.',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'An internal server error occurred while creating your account. Please try again later.',
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email address and password.',
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: cleanEmail });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email address or password. Please verify your credentials.',
      });
    }

    // Verify password match using bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email address or password. Please verify your credentials.',
      });
    }

    // Admin role check: Admin users cannot access student-only dashboard
    if (user.role === 'admin' && userType === 'student') {
      return res.status(403).json({
        success: false,
        message: 'Administrative accounts must log in through the Administrator Console.',
      });
    }

    // Initialize default student records if this is an existing user without records
    if (user.role === 'student') {
      await initializeStudentData(user._id);
    }

    // Create persistent session in MongoDB and generate tokens
    const { session, accessToken, refreshToken } = await createSessionForUser(user, req);

    // Set secure HTTP-only cookies
    setSessionCookies(res, accessToken, refreshToken);

    return res.status(200).json({
      success: true,
      message: 'Welcome back to BharatVerse!',
      token: accessToken,
      refreshToken,
      sessionId: session.sessionToken,
      session: {
        createdAt: session.createdAt,
        lastActiveAt: session.lastActiveAt,
        inactivityTimeoutMs: session.inactivityTimeoutMs,
        absoluteExpiresAt: session.absoluteExpiresAt,
      },
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username || user.fullName,
        email: user.email,
        role: user.role,
        interest: user.interest,
        profileImage: user.profileImage || '',
        profilePhoto: user.profileImage || '',
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('[Login Controller Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'An internal server error occurred while signing in. Please try again later.',
    });
  }
};

export const logoutUser = async (req, res) => {
  try {
    // 1. Invalidate session in MongoDB
    let invalidated = false;
    if (req.session) {
      await req.session.invalidate('Manual logout');
      invalidated = true;
    }

    const sessionId = req.body?.sessionId || req.headers['x-session-id'];
    const refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;

    if (!invalidated && sessionId) {
      await Session.updateMany(
        { sessionToken: sessionId, isValid: true },
        { isValid: false, revokedAt: new Date(), revocationReason: 'Manual logout by sessionId' }
      );
      invalidated = true;
    }

    if (!invalidated && refreshToken) {
      await Session.updateMany(
        { refreshToken, isValid: true },
        { isValid: false, revokedAt: new Date(), revocationReason: 'Manual logout by refreshToken' }
      );
      invalidated = true;
    }

    // If candidate JWT exists, decode and invalidate by decoded.sessionId
    if (!invalidated) {
      const candidateToken = req.cookies?.token || (req.headers.authorization && req.headers.authorization.startsWith('Bearer ') ? req.headers.authorization.split(' ')[1] : null);
      if (candidateToken) {
        try {
          const decoded = jwt.decode(candidateToken);
          if (decoded && decoded.sessionId) {
            await Session.updateMany(
              { sessionToken: decoded.sessionId, isValid: true },
              { isValid: false, revokedAt: new Date(), revocationReason: 'Manual logout by token decoded session' }
            );
          }
        } catch {
          // ignore
        }
      }
    }

    // 2. Clear cookies
    clearSessionCookies(res);

    return res.status(200).json({
      success: true,
      message: 'Successfully logged out of BharatVerse.',
    });
  } catch (error) {
    console.error('[Logout Error]:', error);
    clearSessionCookies(res);
    return res.status(500).json({
      success: false,
      message: 'An error occurred during logout.',
    });
  }
};

export const verifySession = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'No active session found.',
      });
    }

    let session = req.session;

    // If session doesn't exist yet (e.g. legacy token), create one for persistence
    if (!session) {
      const created = await createSessionForUser(user, req);
      session = created.session;
      setSessionCookies(res, created.accessToken, created.refreshToken);
      req.session = session;
    } else {
      // Touch session
      session.lastActiveAt = new Date();
      await session.save();
    }

    // Issue refreshed access token containing sessionId
    const secret = process.env.JWT_SECRET || 'bharatverse_heritage_jwt_secret_key_2026';
    const accessToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
        sessionId: session.sessionToken,
      },
      secret,
      { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || '15m' }
    );

    setSessionCookies(res, accessToken, session.refreshToken);

    return res.status(200).json({
      success: true,
      authenticated: true,
      token: accessToken,
      refreshToken: session.refreshToken,
      sessionId: session.sessionToken,
      session: {
        createdAt: session.createdAt,
        lastActiveAt: session.lastActiveAt,
        inactivityTimeoutMs: session.inactivityTimeoutMs,
        absoluteExpiresAt: session.absoluteExpiresAt,
      },
      user: {
        id: user._id,
        _id: user._id,
        fullName: user.fullName,
        username: user.username || user.fullName,
        email: user.email,
        role: user.role,
        interest: user.interest,
        interests: user.interests && user.interests.length ? user.interests : [user.interest || 'Indian History'],
        profileImage: user.profileImage || '',
        profilePhoto: user.profileImage || '',
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('[Verify Session Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to verify session.',
    });
  }
};

export const refreshSession = async (req, res) => {
  try {
    const candidateRefreshToken =
      req.cookies?.refreshToken ||
      req.body?.refreshToken ||
      req.headers['x-refresh-token'];

    if (!candidateRefreshToken) {
      return res.status(401).json({
        success: false,
        authRequired: true,
        message: 'No refresh token provided. Please log in.',
      });
    }

    const { session, status, reason } = await Session.findAndValidate({
      refreshToken: candidateRefreshToken,
    });

    if (status === 'EXPIRED') {
      clearSessionCookies(res);
      return res.status(401).json({
        success: false,
        expired: true,
        message: reason || 'Your session has expired due to inactivity. Please log in again.',
      });
    }

    if (status !== 'VALID' || !session || !session.isValid) {
      clearSessionCookies(res);
      return res.status(401).json({
        success: false,
        invalidToken: true,
        message: 'Refresh token is invalid or has been revoked. Please log in again.',
      });
    }

    const user = await User.findById(session.userId).select('-password');
    if (!user) {
      clearSessionCookies(res);
      return res.status(401).json({
        success: false,
        userNotFound: true,
        message: 'User associated with session not found.',
      });
    }

    // Touch session activity
    session.lastActiveAt = new Date();
    await session.save();

    // Issue refreshed access token
    const secret = process.env.JWT_SECRET || 'bharatverse_heritage_jwt_secret_key_2026';
    const accessToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
        sessionId: session.sessionToken,
      },
      secret,
      { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || '15m' }
    );

    setSessionCookies(res, accessToken, session.refreshToken);

    return res.status(200).json({
      success: true,
      token: accessToken,
      sessionId: session.sessionToken,
      session: {
        createdAt: session.createdAt,
        lastActiveAt: session.lastActiveAt,
        inactivityTimeoutMs: session.inactivityTimeoutMs,
        absoluteExpiresAt: session.absoluteExpiresAt,
      },
      user: {
        id: user._id,
        _id: user._id,
        fullName: user.fullName,
        username: user.username || user.fullName,
        email: user.email,
        role: user.role,
        interest: user.interest,
        profileImage: user.profileImage || '',
        profilePhoto: user.profileImage || '',
      },
    });
  } catch (error) {
    console.error('[Refresh Session Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to refresh session.',
    });
  }
};

export const recordActivity = async (req, res) => {
  try {
    const session = req.session;
    if (session) {
      session.lastActiveAt = new Date();
      await session.save();

      return res.status(200).json({
        success: true,
        message: 'Activity recorded.',
        lastActiveAt: session.lastActiveAt,
        inactivityTimeoutMs: session.inactivityTimeoutMs,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Active.',
    });
  } catch (error) {
    console.error('[Record Activity Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to record activity.',
    });
  }
};

// ==========================================
// PHASE 1: FORGOT PASSWORD & OTP VERIFICATION
// ==========================================

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid registered email address.',
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Check rate limit (cooldown) to prevent email spam
    const { rateLimited, remainingSeconds } = checkOtpRateLimit(cleanEmail);
    if (rateLimited) {
      return res.status(429).json({
        success: false,
        message: `Please wait ${remainingSeconds} second${remainingSeconds === 1 ? '' : 's'} before requesting another verification code.`,
        remainingSeconds,
      });
    }

    // Verify email service configuration upfront to never claim email was sent if Nodemailer is unconfigured
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS || process.env.EMAIL_APP_PASSWORD;
    if (!emailUser || !emailPass) {
      return res.status(500).json({
        success: false,
        message: 'Email delivery service is not configured. Please set EMAIL_USER and EMAIL_PASS in backend/.env.',
      });
    }

    const user = await User.findOne({ email: cleanEmail });

    // For unknown email addresses, return generic response without leaking account existence
    if (!user) {
      return res.status(200).json({
        success: true,
        message: 'If an account is associated with this email address, a 6-digit verification code has been dispatched.',
      });
    }

    // Invalidate any existing OTPs for this email
    await PasswordResetOtp.deleteMany({ email: cleanEmail });

    // Generate cryptographically secure 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();
    const saltRounds = 10;
    const otpHash = await bcrypt.hash(otp, saltRounds);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await PasswordResetOtp.create({
      email: cleanEmail,
      otpHash,
      expiresAt,
    });

    recordOtpSent(cleanEmail);

    // Send email via Nodemailer
    try {
      await sendPasswordResetEmail(cleanEmail, otp);
    } catch (sendError) {
      // Invalidate the OTP since delivery failed so no orphan active OTP exists
      await PasswordResetOtp.deleteMany({ email: cleanEmail });
      console.error('[Forgot Password Error]: Failed to dispatch email via Nodemailer:', sendError.message);
      return res.status(500).json({
        success: false,
        message: sendError.message || 'Unable to deliver verification code. Please check email service configuration.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'A 6-digit verification code has been sent to your email address.',
    });
  } catch (error) {
    console.error('[Forgot Password Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to process password recovery request. Please try again later.',
    });
  }
};

export const verifyResetOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both your email address and 6-digit verification code.',
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = String(otp).trim();

    if (!/^\d{6}$/.test(cleanOtp)) {
      return res.status(400).json({
        success: false,
        message: 'Verification code must be exactly 6 digits.',
      });
    }

    const record = await PasswordResetOtp.findOne({
      email: cleanEmail,
      verified: false,
    }).sort({ createdAt: -1 });

    if (!record) {
      return res.status(400).json({
        success: false,
        message: 'No active verification code found or code has already been used. Please request a new code.',
      });
    }

    // Check expiration (5 minutes)
    if (new Date() > record.expiresAt) {
      await PasswordResetOtp.deleteOne({ _id: record._id });
      return res.status(400).json({
        success: false,
        message: 'The verification code has expired (5 minute limit). Please request a new code.',
      });
    }

    // Check maximum attempts (5 attempts limit)
    if (record.attempts >= 5) {
      await PasswordResetOtp.deleteOne({ _id: record._id });
      return res.status(429).json({
        success: false,
        message: 'Maximum verification attempts exceeded (5). For security, this code has been invalidated. Please request a new code.',
      });
    }

    record.attempts += 1;

    // Verify OTP hash
    const isMatch = await bcrypt.compare(cleanOtp, record.otpHash);
    if (!isMatch) {
      await record.save();
      const remainingAttempts = Math.max(0, 5 - record.attempts);
      return res.status(400).json({
        success: false,
        message: `Invalid verification code. ${remainingAttempts} attempt${remainingAttempts === 1 ? '' : 's'} remaining.`,
        remainingAttempts,
      });
    }

    // OTP Verified! Invalidate the OTP from being reused, issue secure one-time reset token
    record.verified = true;
    const rawResetToken = crypto.randomBytes(32).toString('hex');
    record.resetTokenHash = await bcrypt.hash(rawResetToken, 10);
    record.expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes to finish password creation
    await record.save();

    return res.status(200).json({
      success: true,
      message: 'Email successfully verified! Please create your new password.',
      resetToken: rawResetToken,
    });
  } catch (error) {
    console.error('[Verify OTP Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred during verification. Please try again.',
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, resetToken, newPassword, confirmPassword } = req.body;

    if (!email || !resetToken || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (email, reset token, new password, and confirmation).',
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        field: 'confirmPassword',
        message: 'Passwords do not match. Please verify your new password.',
      });
    }

    if (!PASSWORD_REGEX.test(newPassword)) {
      return res.status(400).json({
        success: false,
        field: 'newPassword',
        message: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.',
      });
    }

    // Verify valid reset token session
    const record = await PasswordResetOtp.findOne({
      email: cleanEmail,
      verified: true,
    }).sort({ createdAt: -1 });

    if (!record || !record.resetTokenHash) {
      return res.status(400).json({
        success: false,
        message: 'No verified reset session found. Please start the verification process over.',
      });
    }

    if (new Date() > record.expiresAt) {
      await PasswordResetOtp.deleteMany({ email: cleanEmail });
      return res.status(400).json({
        success: false,
        message: 'Password reset session has expired. Please request a new verification code.',
      });
    }

    const tokenValid = await bcrypt.compare(resetToken, record.resetTokenHash);
    if (!tokenValid) {
      return res.status(403).json({
        success: false,
        message: 'Invalid password reset session token. Access denied.',
      });
    }

    // Find and update user password
    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Account not found.',
      });
    }

    const saltRounds = 10;
    user.password = await bcrypt.hash(newPassword, saltRounds);
    await user.save();

    // Invalidate all reset sessions & OTPs for this user
    await PasswordResetOtp.deleteMany({ email: cleanEmail });

    return res.status(200).json({
      success: true,
      message: 'Your password has been reset successfully. Please login with your new password.',
    });
  } catch (error) {
    console.error('[Reset Password Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to reset password. Please try again later.',
    });
  }
};

// ==========================================
// PHASE 2 & 3: GOOGLE & GITHUB OAUTH LOGIN
// ==========================================

export const googleAuth = async (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const callbackUrl = process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/google/callback';
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

  if (!clientId || clientId.trim() === '') {
    console.error('[Google OAuth Error]: GOOGLE_CLIENT_ID is not configured in backend/.env');
    return res.redirect(`${clientUrl}/login?error=${encodeURIComponent('Google OAuth is not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in backend/.env.')}`);
  }

  console.log(`[Google OAuth]: Initiating Google OAuth 2.0 flow with callback: ${callbackUrl}`);
  const scope = encodeURIComponent('openid email profile');
  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(callbackUrl)}&response_type=code&scope=${scope}&access_type=offline&prompt=select_account`;

  return res.redirect(googleAuthUrl);
};

export const googleAuthCallback = async (req, res) => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  try {
    const { code, error, error_description } = req.query;

    if (error || !code) {
      const errMsg = error_description || error || 'Google login was cancelled or denied.';
      console.warn('[Google OAuth Notice]:', errMsg);
      return res.redirect(`${clientUrl}/login?error=${encodeURIComponent(errMsg)}`);
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const callbackUrl = process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/google/callback';

    if (!clientId || !clientSecret) {
      console.error('[Google OAuth Error]: Missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET');
      return res.redirect(`${clientUrl}/login?error=${encodeURIComponent('Google OAuth credentials not configured on the server.')}`);
    }

    console.log('[Google OAuth]: Exchanging authorization code for access token...');
    // 1. Exchange code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: String(code),
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: callbackUrl,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      const exchangeErr = tokenData.error_description || tokenData.error || 'Failed to exchange authorization code with Google';
      console.error('[Google OAuth Token Error]:', exchangeErr);
      throw new Error(exchangeErr);
    }

    // 2. Fetch User Profile
    console.log('[Google OAuth]: Fetching user profile from Google UserInfo endpoint...');
    const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await profileRes.json();

    if (!profile || !profile.email) {
      throw new Error('Google profile did not contain a verified email address');
    }

    if (!profile.email_verified) {
      return res.redirect(`${clientUrl}/login?error=${encodeURIComponent('Google account email is not verified by Google.')}`);
    }

    const cleanEmail = profile.email.toLowerCase().trim();
    const resolvedName = profile.name || cleanEmail.split('@')[0] || 'Google Explorer';
    console.log(`[Google OAuth]: Verified Google profile for: ${cleanEmail}`);

    // 3. Find or Create User
    let user = await User.findOne({ googleId: profile.sub });
    if (!user) {
      // Check if user exists by email to link account (without overwriting password)
      user = await User.findOne({ email: cleanEmail });
      if (user) {
        console.log(`[Google OAuth]: Linking Google account to existing user account ${user._id}`);
        user.googleId = profile.sub;
        if (!user.profileImage && profile.picture) {
          user.profileImage = profile.picture;
        }
        if (!user.username) {
          user.username = resolvedName;
        }
        await user.save();
      } else {
        // Create new student user
        console.log(`[Google OAuth]: Creating new BharatVerse student account for: ${cleanEmail}`);
        user = new User({
          fullName: resolvedName,
          username: resolvedName,
          email: cleanEmail,
          googleId: profile.sub,
          authProvider: 'google',
          profileImage: profile.picture || '',
          role: 'student',
          interest: 'Indian History',
          interests: ['Indian History'],
          acceptedTerms: true,
          dateOfBirth: new Date('2000-01-01'),
        });
        await user.save();
        await initializeStudentData(user._id);
      }
    } else {
      // Existing user: ensure profileImage and username are up-to-date if missing
      let modified = false;
      if (!user.profileImage && profile.picture) {
        user.profileImage = profile.picture;
        modified = true;
      }
      if (!user.username) {
        user.username = resolvedName;
        modified = true;
      }
      if (modified) {
        await user.save();
      }
    }

    // 4. Create Persistent Session & Cookies
    const { session, accessToken: jwtToken, refreshToken } = await createSessionForUser(user, req);
    setSessionCookies(res, jwtToken, refreshToken);

    const safeUser = {
      id: user._id,
      fullName: user.fullName,
      username: user.username || user.fullName,
      email: user.email,
      role: user.role,
      interest: user.interest,
      profileImage: user.profileImage || '',
      createdAt: user.createdAt,
    };

    console.log(`[Google OAuth Success]: Successfully authenticated ${user.email} (${user.role}). Redirecting to /dashboard.`);
    return res.redirect(`${clientUrl}/dashboard?oauth=success&token=${jwtToken}&user=${encodeURIComponent(JSON.stringify(safeUser))}`);
  } catch (err) {
    console.error('[Google OAuth Error]:', err.message || err);
    return res.redirect(`${clientUrl}/login?error=${encodeURIComponent(err.message || 'Google authentication failed. Please try again.')}`);
  }
};

export const githubAuth = async (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const callbackUrl = process.env.GITHUB_CALLBACK_URL || 'http://localhost:5000/api/auth/github/callback';
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

  if (!clientId || clientId.trim() === '') {
    return res.redirect(`${clientUrl}/login?error=${encodeURIComponent('GitHub OAuth is not configured. Please set GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in backend/.env.')}`);
  }

  const scope = encodeURIComponent('read:user user:email');
  const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(callbackUrl)}&scope=${scope}`;

  return res.redirect(githubAuthUrl);
};

export const githubAuthCallback = async (req, res) => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  try {
    const { code, error } = req.query;

    if (error || !code) {
      return res.redirect(`${clientUrl}/login?error=${encodeURIComponent('GitHub login was cancelled or denied.')}`);
    }

    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;

    // 1. Exchange code for token
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code: String(code),
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      throw new Error(tokenData.error_description || 'Failed to exchange authorization code with GitHub');
    }

    const accessToken = tokenData.access_token;

    // 2. Fetch User Profile
    const profileRes = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'User-Agent': 'BharatVerse-App',
      },
    });
    const profile = await profileRes.json();

    // 3. Fetch User Emails (to ensure verified email)
    const emailsRes = await fetch('https://api.github.com/user/emails', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'User-Agent': 'BharatVerse-App',
      },
    });
    const emails = await emailsRes.json();

    let verifiedEmail = null;
    if (Array.isArray(emails)) {
      const primaryVerified = emails.find((e) => e.primary && e.verified);
      const anyVerified = emails.find((e) => e.verified);
      verifiedEmail = primaryVerified ? primaryVerified.email : anyVerified ? anyVerified.email : null;
    } else if (profile.email) {
      verifiedEmail = profile.email;
    }

    if (!verifiedEmail) {
      return res.redirect(`${clientUrl}/login?error=${encodeURIComponent('Your GitHub account does not provide a verified email address.')}`);
    }

    const cleanEmail = verifiedEmail.toLowerCase().trim();
    const githubIdStr = String(profile.id);

    // 4. Find or Create User
    let user = await User.findOne({ githubId: githubIdStr });
    if (!user) {
      user = await User.findOne({ email: cleanEmail });
      if (user) {
        user.githubId = githubIdStr;
        if (!user.profileImage && profile.avatar_url) {
          user.profileImage = profile.avatar_url;
        }
        await user.save();
      } else {
        user = new User({
          fullName: profile.name || profile.login || cleanEmail.split('@')[0] || 'GitHub Explorer',
          email: cleanEmail,
          githubId: githubIdStr,
          authProvider: 'github',
          profileImage: profile.avatar_url || '',
          role: 'student',
          interest: 'Indian History',
          acceptedTerms: true,
          dateOfBirth: new Date('2000-01-01'),
        });
        await user.save();
        await initializeStudentData(user._id);
      }
    }

    // 5. Create Persistent Session & Cookies
    const { session, accessToken: jwtToken, refreshToken } = await createSessionForUser(user, req);
    setSessionCookies(res, jwtToken, refreshToken);

    const safeUser = {
      id: user._id,
      fullName: user.fullName,
      username: user.username || user.fullName,
      email: user.email,
      role: user.role,
      interest: user.interest,
      profileImage: user.profileImage || '',
      profilePhoto: user.profileImage || '',
      createdAt: user.createdAt,
    };

    return res.redirect(`${clientUrl}/dashboard?oauth=success&token=${jwtToken}&user=${encodeURIComponent(JSON.stringify(safeUser))}`);
  } catch (err) {
    console.error('[GitHub OAuth Error]:', err);
    return res.redirect(`${clientUrl}/login?error=${encodeURIComponent('GitHub authentication failed. Please try again.')}`);
  }
};
