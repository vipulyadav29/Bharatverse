import React, { useState } from 'react';
import { Mail, ArrowRight, X, Lock, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import VerifyOTP from './VerifyOTP';
import ResetPassword from './ResetPassword';
import { dashboardApi } from '../../services/dashboardApi';
import { useLanguage } from '../../context/LanguageContext';

const STEPS = {
  EMAIL_INPUT: 'EMAIL_INPUT',
  VERIFY_OTP: 'VERIFY_OTP',
  RESET_PASSWORD: 'RESET_PASSWORD',
};

const ForgotPasswordModal = ({ isOpen, onClose, onResetSuccess, initialEmail = '' }) => {
  const { isHindi } = useLanguage();
  const [currentStep, setCurrentStep] = useState(STEPS.EMAIL_INPUT);
  const [email, setEmail] = useState(initialEmail || '');
  const [resetToken, setResetToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  React.useEffect(() => {
    if (initialEmail && isOpen) {
      setEmail(initialEmail);
    }
  }, [initialEmail, isOpen]);

  if (!isOpen) return null;

  const handleSendOtpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const res = await dashboardApi.forgotPassword(email.trim());
      setInfoMessage(res.message || 'Verification code sent to your registered email address.');
      setCurrentStep(STEPS.VERIFY_OTP);
    } catch (err) {
      setError(err.message || 'Failed to dispatch verification code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (otpCode) => {
    const res = await dashboardApi.verifyResetOtp(email.trim(), otpCode);
    if (res.resetToken) {
      setResetToken(res.resetToken);
      setCurrentStep(STEPS.RESET_PASSWORD);
    } else {
      throw new Error('Verification token not received.');
    }
  };

  const handleResendOtp = async () => {
    const res = await dashboardApi.forgotPassword(email.trim());
    return res;
  };

  const handlePasswordResetComplete = async (newPassword, confirmPassword) => {
    const res = await dashboardApi.resetPassword(email.trim(), resetToken, newPassword, confirmPassword);
    onResetSuccess(email.trim(), res.message || 'Password updated successfully! Please log in.');
    onClose();
  };

  const handleModalClose = () => {
    setCurrentStep(STEPS.EMAIL_INPUT);
    setEmail('');
    setResetToken('');
    setError('');
    setInfoMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleModalClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-md bg-[#071827]/95 backdrop-blur-xl border border-[#F5B942]/40 rounded-2xl sm:rounded-3xl shadow-[0_12px_50px_rgba(0,0,0,0.85)] p-6 sm:p-8 z-10 flex flex-col overflow-hidden select-none my-auto"
        >
          {/* Subtle Golden Glow */}
          <div className="absolute -top-14 -right-14 w-32 h-32 bg-[#F5B942]/10 rounded-full blur-2xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={handleModalClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-[#9CA3AF] hover:text-[#F5B942] hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Logo / Icon Bar */}
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[#F5B942]/15 border border-[#F5B942]/40 flex items-center justify-center text-[#F5B942]">
              <Lock className="w-4.5 h-4.5" />
            </div>
            <span className="font-serif-title text-sm font-bold tracking-wider text-[#F5B942] uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> {isHindi ? 'भारतवर्ष सुरक्षा' : 'BharatVerse Security'}
            </span>
          </div>

          {/* STEP 1: Email Input */}
          {currentStep === STEPS.EMAIL_INPUT && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4 text-left"
            >
              <div>
                <h3 className="text-xl font-bold text-white font-serif-title tracking-wide">
                  {isHindi ? 'पासवर्ड भूल गए?' : 'Forgot Your Password?'}
                </h3>
                <p className="text-xs text-[#D1D5DB] mt-1 leading-relaxed">
                  {isHindi
                    ? 'चिंता न करें! अपना पंजीकृत ईमेल दर्ज करें और हम आपको सत्यापन कोड भेजेंगे।'
                    : "Don't worry! Enter your registered email address and we'll send you a verification code."}
                </p>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/50 text-xs text-red-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ff5252]" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSendOtpSubmit} className="space-y-4 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-[#D1D5DB] mb-1.5">
                    {isHindi ? 'ईमेल पता' : 'Email Address'}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError('');
                      }}
                      placeholder={isHindi ? 'अपना पंजीकृत ईमेल दर्ज करें' : 'Enter your registered email'}
                      className="w-full bg-[#050D18] border border-white/20 focus:border-[#F5B942] rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-gray-500 outline-none transition-all focus:ring-1 focus:ring-[#F5B942]"
                      disabled={loading}
                      autoFocus
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || !email.trim()}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs sm:text-sm tracking-wide shadow-[0_4px_15px_rgba(245,185,66,0.3)] hover:shadow-[0_6px_20px_rgba(245,185,66,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{isHindi ? 'सत्यापन कोड भेजा जा रहा है...' : 'Sending Verification Code...'}</span>
                    </>
                  ) : (
                    <>
                      <span>{isHindi ? 'ओटीपी भेजें' : 'Send OTP'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={handleModalClose}
                    className="text-xs text-[#9CA3AF] hover:text-[#F5B942] transition-colors cursor-pointer"
                  >
                    {isHindi ? 'लॉग इन पर वापस' : 'Back to Login'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 2: Verify OTP */}
          {currentStep === STEPS.VERIFY_OTP && (
            <VerifyOTP
              email={email}
              onVerified={handleVerifyOtp}
              onResendOtp={handleResendOtp}
              onBackToEmail={() => setCurrentStep(STEPS.EMAIL_INPUT)}
            />
          )}

          {/* STEP 3: Reset Password */}
          {currentStep === STEPS.RESET_PASSWORD && (
            <ResetPassword
              email={email}
              resetToken={resetToken}
              onPasswordResetSuccess={handlePasswordResetComplete}
            />
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ForgotPasswordModal;
