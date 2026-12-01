import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, ArrowRight, RotateCcw, AlertCircle, Loader2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const VerifyOTP = ({ email, onVerified, onResendOtp, onBackToEmail }) => {
  const { isHindi } = useLanguage();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(60);
  const [expiryCountdown, setExpiryCountdown] = useState(300); // 5 minutes (300 seconds)
  const inputRefs = useRef([]);

  // Auto-focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  // Expiry countdown timer (5 minutes)
  useEffect(() => {
    const timer = setInterval(() => {
      setExpiryCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Resend cooldown timer (60 seconds)
  useEffect(() => {
    let resendTimer;
    if (resendCooldown > 0) {
      resendTimer = setInterval(() => {
        setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(resendTimer);
  }, [resendCooldown]);

  const formatCountdown = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInputChange = (index, value) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    // Handle single character
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    // Automatically advance to the next input box
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const digits = pastedData.split('');
      setOtp(digits);
      setError('');
      if (inputRefs.current[5]) {
        inputRefs.current[5].focus();
      }
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join('');

    if (fullOtp.length !== 6) {
      setError('Please enter all 6 digits of the verification code.');
      return;
    }

    if (expiryCountdown <= 0) {
      setError('The verification code has expired. Please request a new code.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await onVerified(fullOtp);
    } catch (err) {
      setError(err.message || 'Invalid verification code. Please check your email and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0 || resending) return;
    setResending(true);
    setError('');
    try {
      await onResendOtp();
      setResendCooldown(60);
      setExpiryCountdown(300);
      setOtp(['', '', '', '', '', '']);
      if (inputRefs.current[0]) inputRefs.current[0].focus();
    } catch (err) {
      setError(err.message || 'Failed to resend verification code. Please wait and try again.');
    } finally {
      setResending(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-5 text-left"
    >
      <div>
        <h3 className="text-xl font-bold text-white font-serif-title tracking-wide">
          {isHindi ? 'अपना ईमेल सत्यापित करें' : 'Verify Your Email'}
        </h3>
        <p className="text-xs text-[#D1D5DB] mt-1 leading-relaxed">
          {isHindi ? '६-अंकों का सत्यापन कोड दर्ज करें जो भेजा गया है ' : 'Enter the 6-digit verification code sent to '}
          <span className="text-[#F5B942] font-semibold">{email}</span>.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/50 text-xs text-red-200 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ff5252]" />
          <span>{error}</span>
        </div>
      )}

      {/* Expiry Countdown Banner */}
      <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#050D18]/80 border border-white/10 text-xs text-[#D1D5DB]">
        <div className="flex items-center gap-1.5 text-[#F5B942]">
          <Clock className="w-3.5 h-3.5" />
          <span>{isHindi ? 'कोड समाप्ति समय:' : 'Code Expires In:'}</span>
        </div>
        <span className={`font-mono font-bold ${expiryCountdown < 60 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
          {formatCountdown(expiryCountdown)}
        </span>
      </div>

      {/* 6 OTP Input Boxes */}
      <form onSubmit={handleVerifySubmit} className="space-y-5">
        <div className="flex items-center justify-between gap-2 sm:gap-2.5">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              className="w-11 h-13 sm:w-12 sm:h-14 text-center font-mono text-xl sm:text-2xl font-bold bg-[#050D18] border border-white/20 focus:border-[#F5B942] text-[#F5B942] rounded-xl outline-none shadow-inner transition-all focus:ring-2 focus:ring-[#F5B942]/20"
              disabled={loading || expiryCountdown <= 0}
            />
          ))}
        </div>

        <p className="text-[11px] text-[#9CA3AF] text-center">
          {isHindi ? 'सुरक्षा: प्रति कोड अधिकतम ५ सत्यापन प्रयासों की अनुमति है।' : 'Security: Maximum 5 verification attempts permitted per code.'}
        </p>

        {/* Verify Button */}
        <button
          type="submit"
          disabled={loading || otp.join('').length !== 6 || expiryCountdown <= 0}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs sm:text-sm tracking-wide shadow-[0_4px_15px_rgba(245,185,66,0.3)] hover:shadow-[0_6px_20px_rgba(245,185,66,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{isHindi ? 'कोड सत्यापित हो रहा है...' : 'Verifying Code...'}</span>
            </>
          ) : (
            <>
              <span>{isHindi ? 'सत्यापित करें और आगे बढ़ें' : 'Verify & Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        {/* Resend & Back Options */}
        <div className="flex items-center justify-between text-xs pt-1">
          <button
            type="button"
            onClick={onBackToEmail}
            className="text-[#9CA3AF] hover:text-white transition-colors cursor-pointer"
          >
            {isHindi ? 'ईमेल बदलें' : 'Change Email'}
          </button>

          <button
            type="button"
            onClick={handleResend}
            disabled={resendCooldown > 0 || resending}
            className="text-[#F5B942] hover:text-[#E9A52D] font-semibold disabled:text-[#6B7280] disabled:cursor-not-allowed flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
            <span>
              {resendCooldown > 0
                ? (isHindi ? `कोड पुनः भेजें (${resendCooldown}s)` : `Resend Code (${resendCooldown}s)`)
                : (isHindi ? 'कोड पुनः भेजें' : 'Resend Code')}
            </span>
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default VerifyOTP;
