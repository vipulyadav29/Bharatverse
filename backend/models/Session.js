import mongoose from 'mongoose';

const DEFAULT_INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes default
const DEFAULT_ABSOLUTE_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const sessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    sessionToken: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    refreshToken: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    userAgent: {
      type: String,
      default: '',
    },
    ipAddress: {
      type: String,
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
    lastActiveAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    inactivityTimeoutMs: {
      type: Number,
      default: DEFAULT_INACTIVITY_TIMEOUT_MS,
    },
    absoluteExpiresAt: {
      type: Date,
      default: () => new Date(Date.now() + DEFAULT_ABSOLUTE_EXPIRY_MS),
      index: true,
    },
    isValid: {
      type: Boolean,
      default: true,
      index: true,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
    revocationReason: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    collection: 'sessions',
  }
);

/**
 * Checks whether a given session document is expired
 * @param {Object} session - The session Mongoose document or plain object
 * @returns {{ expired: boolean, reason?: string }}
 */
sessionSchema.methods.checkExpiry = function () {
  if (!this.isValid) {
    return { expired: true, reason: this.revocationReason || 'Session revoked' };
  }

  const now = Date.now();

  // 1. Check absolute session expiration
  if (this.absoluteExpiresAt && now > new Date(this.absoluteExpiresAt).getTime()) {
    return { expired: true, reason: 'Absolute session lifetime exceeded' };
  }

  // 2. Check sliding inactivity expiration (e.g. 30 minutes since last activity / site closed)
  const timeoutMs = this.inactivityTimeoutMs || DEFAULT_INACTIVITY_TIMEOUT_MS;
  const lastActiveTime = new Date(this.lastActiveAt).getTime();
  if (now - lastActiveTime > timeoutMs) {
    return { expired: true, reason: 'Session expired due to inactivity' };
  }

  return { expired: false };
};

/**
 * Touch the session to refresh lastActiveAt timestamp
 */
sessionSchema.methods.touch = async function () {
  this.lastActiveAt = new Date();
  return this.save();
};

/**
 * Invalidate this session
 */
sessionSchema.methods.invalidate = async function (reason = 'Manual logout') {
  this.isValid = false;
  this.revokedAt = new Date();
  this.revocationReason = reason;
  return this.save();
};

// Helpful static helper to validate and touch a session by sessionId or refreshToken
sessionSchema.statics.findAndValidate = async function (filter) {
  const session = await this.findOne(filter);
  if (!session) {
    return { session: null, status: 'NOT_FOUND' };
  }

  const expiryCheck = session.checkExpiry();
  if (expiryCheck.expired) {
    if (session.isValid) {
      session.isValid = false;
      session.revokedAt = new Date();
      session.revocationReason = expiryCheck.reason;
      await session.save();
    }
    return { session, status: 'EXPIRED', reason: expiryCheck.reason };
  }

  return { session, status: 'VALID' };
};

const Session = mongoose.model('Session', sessionSchema);

export default Session;
export { DEFAULT_INACTIVITY_TIMEOUT_MS, DEFAULT_ABSOLUTE_EXPIRY_MS };
