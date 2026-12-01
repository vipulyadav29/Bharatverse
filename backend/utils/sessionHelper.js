import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import Session, { DEFAULT_INACTIVITY_TIMEOUT_MS, DEFAULT_ABSOLUTE_EXPIRY_MS } from '../models/Session.js';

const JWT_SECRET = process.env.JWT_SECRET || 'bharatverse_heritage_jwt_secret_key_2026';
const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY || '15m';

// Configurable inactivity timeout (default 30 mins)
export const getInactivityTimeoutMs = () => {
  const envVal = parseInt(process.env.SESSION_INACTIVITY_TIMEOUT_MS, 10);
  return !isNaN(envVal) && envVal > 0 ? envVal : DEFAULT_INACTIVITY_TIMEOUT_MS;
};

// Configurable absolute expiry (default 7 days)
export const getAbsoluteExpiryMs = () => {
  const envVal = parseInt(process.env.SESSION_ABSOLUTE_EXPIRY_MS, 10);
  return !isNaN(envVal) && envVal > 0 ? envVal : DEFAULT_ABSOLUTE_EXPIRY_MS;
};

/**
 * Creates a persistent session in MongoDB and issues access and refresh tokens.
 * @param {Object} user - User document
 * @param {Object} req - Express request
 * @param {Object} options - Custom timeout options if needed
 */
export const createSessionForUser = async (user, req = {}, options = {}) => {
  const sessionToken = crypto.randomBytes(32).toString('hex');
  const refreshToken = crypto.randomBytes(48).toString('hex');

  const userAgent = req.headers ? req.headers['user-agent'] || '' : '';
  const ipAddress = req.ip || (req.connection && req.connection.remoteAddress) || '';

  const inactivityTimeoutMs = options.inactivityTimeoutMs || getInactivityTimeoutMs();
  const absoluteExpiryMs = options.absoluteExpiryMs || getAbsoluteExpiryMs();
  const absoluteExpiresAt = new Date(Date.now() + absoluteExpiryMs);

  const session = await Session.create({
    userId: user._id,
    sessionToken,
    refreshToken,
    userAgent,
    ipAddress,
    createdAt: new Date(),
    lastActiveAt: new Date(),
    inactivityTimeoutMs,
    absoluteExpiresAt,
    isValid: true,
  });

  const accessToken = jwt.sign(
    {
      id: user._id,
      role: user.role,
      email: user.email,
      sessionId: session.sessionToken,
    },
    JWT_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRY }
  );

  return {
    session,
    accessToken,
    refreshToken,
  };
};

/**
 * Sets secure cookies for access and refresh tokens on the HTTP response.
 */
export const setSessionCookies = (res, accessToken, refreshToken) => {
  const isProduction = process.env.NODE_ENV === 'production';

  if (accessToken) {
    res.cookie('token', accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }

  if (refreshToken) {
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }
};

/**
 * Clears session cookies on the HTTP response.
 */
export const clearSessionCookies = (res) => {
  const isProduction = process.env.NODE_ENV === 'production';
  const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
  };

  res.clearCookie('token', cookieOptions);
  res.clearCookie('refreshToken', cookieOptions);
};
