import nodemailer from 'nodemailer';
import './loadEnv.js';

/**
 * Creates and returns configured Nodemailer SMTP transporter for Gmail
 * Host: smtp.gmail.com, Port: 465, Secure: true
 */
export const getTransporter = () => {
  const user = process.env.EMAIL_USER ? process.env.EMAIL_USER.trim() : '';
  const pass = (process.env.EMAIL_PASS || process.env.EMAIL_APP_PASSWORD || '').trim();

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 5000,
  });
};

/**
 * Startup SMTP configuration verification check using transporter.verify()
 * Logs connection status and diagnoses errors safely without exposing credentials
 * @returns {Promise<{ configured: boolean, verified: boolean, error?: string }>}
 */
export const verifyTransporter = async () => {
  const user = process.env.EMAIL_USER ? process.env.EMAIL_USER.trim() : '';
  const pass = (process.env.EMAIL_PASS || process.env.EMAIL_APP_PASSWORD || '').trim();

  if (!user || !pass) {
    console.warn('\n[Gmail SMTP Configuration Warning]:');
    console.warn('  EMAIL_USER and/or EMAIL_PASS are missing in backend/.env.');
    console.warn('  Forgot Password OTP emails will return a configuration notice until credentials are provided.');
    console.warn('  Required in backend/.env:');
    console.warn('    EMAIL_SERVICE=gmail');
    console.warn('    EMAIL_USER=your-email@gmail.com');
    console.warn('    EMAIL_PASS=your-16-character-app-password\n');
    return { configured: false, verified: false, error: 'EMAIL_USER or EMAIL_PASS not set in backend/.env' };
  }

  const transporter = getTransporter();
  try {
    const maskedUser = user.length > 5 ? `${user.substring(0, 3)}***@${user.split('@')[1] || 'gmail.com'}` : '***';
    console.log(`[Gmail SMTP]: Initiating connection handshake with smtp.gmail.com:465 for ${maskedUser}...`);
    await transporter.verify();
    console.log(`✓ [Gmail SMTP]: Successfully authenticated and verified with smtp.gmail.com:465 for ${maskedUser}!`);
    return { configured: true, verified: true };
  } catch (error) {
    console.error('❌ [Gmail SMTP Verification Failed]:', error.message);
    if (error.code === 'EAUTH' || (error.response && error.response.includes('535'))) {
      console.error('  Cause: Gmail SMTP authentication failed (Invalid credentials / 535-5.7.8).');
      console.error('  Solution: Ensure 2-Step Verification is ON, generate a 16-character App Password at https://myaccount.google.com/apppasswords, and paste it into EMAIL_PASS (without spaces).');
    } else if (error.code === 'ETIMEDOUT' || error.code === 'ECONNREFUSED') {
      console.error('  Cause: Network connection to smtp.gmail.com:465 timed out or was blocked by firewall.');
    }
    return { configured: true, verified: false, error: error.message };
  }
};

const defaultTransporter = getTransporter();
export default defaultTransporter;
