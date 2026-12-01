import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Session from '../models/Session.js';

export const verifyToken = async (req, res, next) => {
  try {
    // 0. If MongoDB is currently disconnected, return 503 instead of false 401
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        isServiceUnavailable: true,
        message: 'Database service is currently initializing or reconnecting. Please retry in a moment.',
      });
    }

    // 1. Collect candidate tokens from Authorization Bearer header and HTTP-only cookie
    const candidateTokens = [];

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      const headerToken = req.headers.authorization.split(' ')[1]?.trim();
      if (headerToken) candidateTokens.push(headerToken);
    }

    if (req.cookies && req.cookies.token) {
      const cookieToken = String(req.cookies.token).trim();
      if (cookieToken && !candidateTokens.includes(cookieToken)) {
        candidateTokens.push(cookieToken);
      }
    }

    if (candidateTokens.length === 0) {
      return res.status(401).json({
        success: false,
        authRequired: true,
        message: 'Authentication required. No session token found. Please log in.',
      });
    }

    // 2. Verify JWT signature across candidate tokens
    const secret = process.env.JWT_SECRET || 'bharatverse_heritage_jwt_secret_key_2026';
    let decoded = null;
    let lastJwtError = null;

    for (const tok of candidateTokens) {
      try {
        decoded = jwt.verify(tok, secret);
        if (decoded) break;
      } catch (jwtErr) {
        lastJwtError = jwtErr;
      }
    }

    if (!decoded) {
      if (lastJwtError && lastJwtError.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          expired: true,
          tokenExpired: true,
          message: 'Your access token has expired. Please refresh your session.',
        });
      }
      return res.status(401).json({
        success: false,
        invalidToken: true,
        message: 'Invalid session token. Please log in again.',
      });
    }

    // 3. If session tracking ID is in token, validate persistent session state in MongoDB
    if (decoded.sessionId) {
      const { session, status, reason } = await Session.findAndValidate({
        sessionToken: decoded.sessionId,
      });

      if (status === 'EXPIRED') {
        return res.status(401).json({
          success: false,
          expired: true,
          sessionExpired: true,
          message: reason || 'Your session has expired due to inactivity. Please log in again.',
        });
      }

      if (status === 'NOT_FOUND' || !session || !session.isValid) {
        return res.status(401).json({
          success: false,
          invalidToken: true,
          message: 'Session has been invalidated or logged out. Please log in again.',
        });
      }

      req.session = session;

      // Throttle DB updates: touch lastActiveAt if more than 10 seconds since last write
      const now = Date.now();
      const lastActiveMs = new Date(session.lastActiveAt).getTime();
      if (now - lastActiveMs > 10000) {
        session.lastActiveAt = new Date();
        session.save().catch((err) => console.warn('[Session Touch Warning]:', err.message));
      }
    }

    // 4. Look up authenticated user in MongoDB
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({
        success: false,
        userNotFound: true,
        message: 'The user account associated with this session no longer exists.',
      });
    }

    // 5. Attach verified user & decoded claims to request object
    req.user = user;
    req.tokenPayload = decoded;
    next();
  } catch (err) {
    console.error('[Auth Middleware Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal authorization error. Please try again.',
    });
  }
};

export const requireStudent = (req, res, next) => {
  if (!req.user || req.user.role !== 'student') {
    return res.status(403).json({
      success: false,
      message: 'Access restricted: This dashboard is exclusively for Student / Explorer accounts.',
    });
  }
  next();
};

/**
 * Optional authentication: Populates req.user if a valid token is provided,
 * but allows unauthenticated requests to continue with req.user = null.
 */
export const verifyOptionalToken = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      req.user = null;
      return next();
    }

    const candidateTokens = [];
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      const headerToken = req.headers.authorization.split(' ')[1]?.trim();
      if (headerToken) candidateTokens.push(headerToken);
    }
    if (req.cookies && req.cookies.token) {
      const cookieToken = String(req.cookies.token).trim();
      if (cookieToken && !candidateTokens.includes(cookieToken)) {
        candidateTokens.push(cookieToken);
      }
    }

    if (candidateTokens.length === 0) {
      req.user = null;
      return next();
    }

    const secret = process.env.JWT_SECRET || 'bharatverse_heritage_jwt_secret_key_2026';
    let decoded = null;
    for (const tok of candidateTokens) {
      try {
        decoded = jwt.verify(tok, secret);
        if (decoded) break;
      } catch (_jwtErr) {
        // continue to next candidate
      }
    }

    if (!decoded) {
      req.user = null;
      return next();
    }

    // If session ID is present, verify session is not expired or revoked
    if (decoded.sessionId) {
      const { session, status } = await Session.findAndValidate({
        sessionToken: decoded.sessionId,
      });
      if (status !== 'VALID' || !session) {
        req.user = null;
        return next();
      }
      req.session = session;
    }

    const user = await User.findById(decoded.id).select('-password');
    req.user = user || null;
    next();
  } catch (_err) {
    req.user = null;
    next();
  }
};
