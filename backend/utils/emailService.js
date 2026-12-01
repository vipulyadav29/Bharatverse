import { getTransporter } from '../config/mailer.js';

// In-memory rate limiting map for OTP email dispatch (email -> lastSentTimestamp)
const otpRequestRateLimits = new Map();
const OTP_COOLDOWN_SECONDS = 60;

/**
 * Checks if the email is currently rate-limited
 * @param {string} email
 * @returns {{ rateLimited: boolean, remainingSeconds: number }}
 */
export const checkOtpRateLimit = (email) => {
  const cleanEmail = email.trim().toLowerCase();
  const lastSent = otpRequestRateLimits.get(cleanEmail);
  if (!lastSent) {
    return { rateLimited: false, remainingSeconds: 0 };
  }

  const elapsedSeconds = Math.floor((Date.now() - lastSent) / 1000);
  if (elapsedSeconds < OTP_COOLDOWN_SECONDS) {
    return { rateLimited: true, remainingSeconds: OTP_COOLDOWN_SECONDS - elapsedSeconds };
  }

  return { rateLimited: false, remainingSeconds: 0 };
};

/**
 * Record that an OTP was sent to enforce cooldown
 * @param {string} email
 */
export const recordOtpSent = (email) => {
  const cleanEmail = email.trim().toLowerCase();
  otpRequestRateLimits.set(cleanEmail, Date.now());

  // Clean up old entries from memory periodically
  if (otpRequestRateLimits.size > 1000) {
    const now = Date.now();
    for (const [key, ts] of otpRequestRateLimits.entries()) {
      if (now - ts > OTP_COOLDOWN_SECONDS * 1000 * 5) {
        otpRequestRateLimits.delete(key);
      }
    }
  }
};

/**
 * Sends a password reset verification code email with golden heritage design
 * @param {string} toEmail
 * @param {string} otp
 * @returns {Promise<{ delivered: boolean, messageId?: string }>}
 */
export const sendPasswordResetEmail = async (toEmail, otp) => {
  const transporter = getTransporter();
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS || process.env.EMAIL_APP_PASSWORD;

  if (!emailUser || !emailPass || !transporter) {
    const msg = 'Email delivery service is not configured. Please set EMAIL_USER and EMAIL_PASS in backend/.env.';
    console.error(`[EmailService Error]: ${msg}`);
    throw new Error(msg);
  }

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BharatVerse Password Reset</title>
</head>
<body style="margin: 0; padding: 0; background-color: #050D18; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #E2E8F0;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #050D18; padding: 40px 15px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" max-width="580" style="max-width: 580px; background-color: #0B1725; border: 1px solid rgba(245, 185, 66, 0.4); border-radius: 18px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);">
          
          <!-- Golden Accent Header Bar -->
          <tr>
            <td style="height: 6px; background: linear-gradient(90deg, #F5B942 0%, #E9A52D 50%, #F5B942 100%);"></td>
          </tr>

          <!-- Header with Logo & Brand -->
          <tr>
            <td style="padding: 35px 35px 20px 35px; text-align: center; border-bottom: 1px solid rgba(245, 185, 66, 0.15);">
              <h1 style="margin: 0; font-family: Georgia, serif; font-size: 28px; font-weight: 800; letter-spacing: 1px; color: #FFFFFF;">
                Bharat<span style="color: #F5B942;">Verse</span>
              </h1>
              <p style="margin: 6px 0 0 0; font-size: 13px; color: #9CA3AF; text-transform: uppercase; letter-spacing: 2px;">
                Heritage Exploration & Learning Platform
              </p>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 35px 35px 25px 35px; text-align: center;">
              <h2 style="margin: 0 0 12px 0; font-family: Georgia, serif; font-size: 22px; font-weight: 700; color: #FFFFFF;">
                Password Reset Verification Code
              </h2>
              <p style="margin: 0 0 25px 0; font-size: 14px; line-height: 1.6; color: #D1D5DB;">
                Hello Explorer, we received a request to reset the password for your BharatVerse account. Use the verification code below to confirm your identity and proceed with the password reset:
              </p>

              <!-- 6-Digit OTP Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin: 10px 0 25px 0;">
                <tr>
                  <td align="center">
                    <div style="display: inline-block; padding: 18px 36px; background-color: #07121F; border: 2px solid #F5B942; border-radius: 14px; box-shadow: 0 0 25px rgba(245, 185, 66, 0.25);">
                      <span style="font-family: 'Courier New', Courier, monospace; font-size: 36px; font-weight: 800; letter-spacing: 10px; color: #F5B942;">
                        ${otp}
                      </span>
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Expiry Notice -->
              <p style="margin: 0 0 20px 0; font-size: 13px; color: #F5B942; font-weight: 600;">
                ⏱ This verification code will expire in <strong>5 minutes</strong>.
              </p>

              <!-- Security Notice Card -->
              <div style="background-color: rgba(220, 69, 69, 0.12); border: 1px solid rgba(220, 69, 69, 0.35); border-radius: 12px; padding: 14px; text-align: left; margin-top: 25px;">
                <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #FCA5A5;">
                  <strong>Security Alert:</strong> Never share your verification code with anyone. BharatVerse staff will never ask for your code. If you did not request a password reset, please ignore this email or secure your account.
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 25px 35px; background-color: #07101B; border-top: 1px solid rgba(255, 255, 255, 0.05); text-align: center;">
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #6B7280;">
                © 2026 BharatVerse Platform. Discover, Learn, Play, Build.
              </p>
              <p style="margin: 0; font-size: 11px; color: #4B5563;">
                This is an automated security transmission. Please do not reply directly to this email.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  try {
    const info = await transporter.sendMail({
      from: `"BharatVerse Security" <${emailUser}>`,
      to: toEmail,
      subject: 'BharatVerse – Password Reset Verification Code',
      text: `Hello Explorer,\n\nYour BharatVerse password reset verification code is: ${otp}\n\nThis code will expire in 5 minutes.\n\nSecurity Notice: Never share your code with anyone. If you did not request a password reset, please ignore this email.\n\n© 2026 BharatVerse Platform`,
      html: htmlContent,
    });
    console.log(`[EmailService]: Password reset verification code successfully sent to ${toEmail} (MessageId: ${info.messageId})`);
    return { delivered: true, messageId: info.messageId };
  } catch (error) {
    console.error('[EmailService Dispatch Error]:', error);
    throw new Error(`Email delivery failed: ${error.message}`);
  }
};
