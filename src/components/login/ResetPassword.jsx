import React, { useState } from 'react';
import { Lock, Eye, EyeOff, Check, X, Shield, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const ResetPassword = ({ email, resetToken, onPasswordResetSuccess }) => {
  const { isHindi } = useLanguage();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const PASSWORD_REQUIREMENTS = [
    {
      id: 'length',
      label: isHindi ? 'न्यूनतम ८ वर्ण' : 'Minimum 8 characters',
      validator: (p) => p.length >= 8,
    },
    {
      id: 'upper',
      label: isHindi ? 'कम से कम एक बड़ा अक्षर (A-Z)' : 'At least one uppercase letter (A-Z)',
      validator: (p) => /[A-Z]/.test(p),
    },
    {
      id: 'lower',
      label: isHindi ? 'कम से कम एक छोटा अक्षर (a-z)' : 'At least one lowercase letter (a-z)',
      validator: (p) => /[a-z]/.test(p),
    },
    {
      id: 'number',
      label: isHindi ? 'कम से कम एक संख्या (0-9)' : 'At least one number (0-9)',
      validator: (p) => /\d/.test(p),
    },
    {
      id: 'special',
      label: isHindi ? 'कम से कम एक विशेष वर्ण (!@#$%^&*)' : 'At least one special character (!@#$%^&*)',
      validator: (p) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(p),
    },
  ];

  const allRequirementsMet = PASSWORD_REQUIREMENTS.every((req) => req.validator(newPassword));
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!allRequirementsMet) {
      setError(isHindi ? 'कृपया सभी पासवर्ड सुरक्षा मानदंडों को पूरा करें।' : 'Please satisfy all password security criteria.');
      return;
    }

    if (!passwordsMatch) {
      setError(isHindi ? 'पासवर्ड मेल नहीं खाते। कृपया सुनिश्चित करें कि दोनों फ़ील्ड समान हैं।' : 'Passwords do not match. Please ensure both fields are identical.');
      return;
    }

    setLoading(true);

    try {
      await onPasswordResetSuccess(newPassword, confirmPassword);
    } catch (err) {
      setError(err.message || (isHindi ? 'पासवर्ड अपडेट करने में विफल। कृपया पुनः प्रयास करें।' : 'Failed to update password. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4 text-left"
    >
      <div>
        <h3 className="text-xl font-bold text-white font-serif-title tracking-wide">
          {isHindi ? 'नया पासवर्ड बनाएं' : 'Create New Password'}
        </h3>
        <p className="text-xs text-[#D1D5DB] mt-1 leading-relaxed">
          {isHindi ? 'अपने भारतवर्ष खाते के लिए एक मजबूत पासवर्ड बनाएं' : 'Create a strong password for your BharatVerse account'} ({email}).
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/50 text-xs text-red-200 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ff5252]" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Field 1: New Password */}
        <div>
          <label className="block text-xs font-semibold text-[#D1D5DB] mb-1.5">
            {isHindi ? 'नया पासवर्ड' : 'New Password'}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setError('');
              }}
              placeholder={isHindi ? 'नया मजबूत पासवर्ड दर्ज करें' : 'Enter new strong password'}
              className="w-full bg-[#050D18] border border-white/20 focus:border-[#F5B942] rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-gray-500 outline-none transition-all focus:ring-1 focus:ring-[#F5B942]"
              disabled={loading}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Field 2: Confirm Password */}
        <div>
          <label className="block text-xs font-semibold text-[#D1D5DB] mb-1.5">
            {isHindi ? 'नए पासवर्ड की पुष्टि करें' : 'Confirm New Password'}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Shield className="w-4 h-4" />
            </div>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError('');
              }}
              placeholder={isHindi ? 'नया पासवर्ड पुनः दर्ज करें' : 'Re-enter new password'}
              className="w-full bg-[#050D18] border border-white/20 focus:border-[#F5B942] rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-gray-500 outline-none transition-all focus:ring-1 focus:ring-[#F5B942]"
              disabled={loading}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {confirmPassword && !passwordsMatch && (
            <p className="text-[11px] text-[#ff6262] mt-1 flex items-center gap-1">
              <X className="w-3 h-3" /> {isHindi ? 'पासवर्ड मेल नहीं खाते' : 'Passwords do not match'}
            </p>
          )}
          {passwordsMatch && (
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
              <Check className="w-3 h-3" /> {isHindi ? 'पासवर्ड मेल खाते हैं' : 'Passwords match'}
            </p>
          )}
        </div>

        {/* Password Requirements Checklist */}
        <div className="p-3 rounded-xl bg-[#050D18]/80 border border-white/10 space-y-1.5 text-[11px]">
          <span className="font-semibold text-gray-400 block mb-1">
            {isHindi ? 'पासवर्ड आवश्यकताएँ:' : 'Password Requirements:'}
          </span>
          {PASSWORD_REQUIREMENTS.map((req) => {
            const isMet = req.validator(newPassword);
            return (
              <div key={req.id} className="flex items-center gap-2">
                {isMet ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border border-gray-600 flex items-center justify-center shrink-0" />
                )}
                <span className={isMet ? 'text-gray-200' : 'text-gray-500'}>
                  {req.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !allRequirementsMet || !passwordsMatch}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs sm:text-sm tracking-wide shadow-[0_4px_15px_rgba(245,185,66,0.3)] hover:shadow-[0_6px_20px_rgba(245,185,66,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer mt-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{isHindi ? 'पासवर्ड अपडेट हो रहा है...' : 'Updating Password...'}</span>
            </>
          ) : (
            <>
              <span>{isHindi ? 'पासवर्ड रीसेट करें एवं साइन इन करें' : 'Reset Password & Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};

export default ResetPassword;
