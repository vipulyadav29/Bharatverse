import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  User, 
  ShieldCheck, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Check, 
  AlertCircle, 
  Info,
  CheckCircle2,
  X,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import dashboardApi from '../../services/dashboardApi';
import ForgotPasswordModal from './ForgotPasswordModal';

const LoginForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, sessionExpiredNotice, setSessionExpiredNotice } = useAuth();
  const { isHindi } = useLanguage();

  const [userType, setUserType] = useState('student'); // 'student' or 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null); // { type: 'info' | 'success' | 'warn' | 'error', text: '' }
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);

  useEffect(() => {
    // Check if redirect has an error query param from OAuth
    const queryParams = new URLSearchParams(location.search);
    const oauthError = queryParams.get('error');
    if (sessionExpiredNotice) {
      setStatusBanner({
        type: 'warn',
        title: 'SESSION EXPIRED',
        text: sessionExpiredNotice,
      });
      setSessionExpiredNotice('');
    } else if (oauthError) {
      setStatusBanner({
        type: 'error',
        title: 'Authentication Notice',
        text: decodeURIComponent(oauthError),
      });
      // Clean query param
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    } else if (location.state?.authRequired || location.state?.error) {
      setStatusBanner({
        type: 'auth-required',
        title: 'SIGN IN REQUIRED',
        text: location.state.error || "Please sign in to access this feature. Join BharatVerse to explore India's history, culture and heritage.",
      });
    } else if (location.state?.successMessage) {
      setStatusBanner({
        type: 'success',
        title: 'Registration Successful',
        text: location.state.successMessage,
      });
      if (location.state?.registeredEmail) {
        setEmail(location.state.registeredEmail);
      }
    }
  }, [location.key, location.state, location.search]);

  const validate = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errs.password = 'Please enter your password.';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatusBanner(null);
      return;
    }

    setLoading(true);
    setStatusBanner(null);

    try {
      const response = await login(email, password, userType);
      if (response.success) {
        setStatusBanner(null);
        if (userType === 'student') {
          const targetFrom = location.state?.from;
          let destination = '/dashboard';
          if (typeof targetFrom === 'string') {
            destination = targetFrom;
          } else if (targetFrom?.pathname) {
            destination = `${targetFrom.pathname}${targetFrom.search || ''}${targetFrom.hash || ''}`;
          }
          navigate(destination, { replace: true });
        } else {
          setStatusBanner({
            type: 'info',
            title: 'Administrator Verified',
            text: 'Admin credentials verified. Administrative console will load shortly.',
          });
        }
      }
    } catch (err) {
      console.error('[Login Error]:', err);
      setStatusBanner({
        type: 'error',
        title: 'Authentication Failed',
        text: err.message || 'Unable to sign in. Please verify your email and password.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    setStatusBanner(null);
    const apiBase = typeof window !== 'undefined' && window.__BHARATVERSE_API_URL__
      ? window.__BHARATVERSE_API_URL__
      : 'http://localhost:5000/api';

    if (provider === 'Google') {
      setGoogleLoading(true);
      window.location.href = `${apiBase}/auth/google`;
    } else if (provider === 'GitHub') {
      setGithubLoading(true);
      window.location.href = `${apiBase}/auth/github`;
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto select-none">
      {/* Production-grade Multi-step Forgot Password & OTP Modal */}
      <ForgotPasswordModal
        isOpen={forgotModalOpen}
        initialEmail={email}
        onClose={() => setForgotModalOpen(false)}
        onResetSuccess={(resetEmail, successMsg) => {
          setEmail(resetEmail);
          setStatusBanner({
            type: 'success',
            title: 'Password Reset Successful',
            text: successMsg,
          });
        }}
      />

      {/* Main Glassmorphic Card */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-[#071827]/90 backdrop-blur-xl border border-[#F5B942]/35 shadow-[0_12px_40px_rgba(0,0,0,0.7)] p-5 sm:p-7 md:p-8 flex flex-col justify-between overflow-hidden">
        
        {/* Subtle Ambient Golden Glow in Card */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#F5B942]/10 rounded-full blur-2xl pointer-events-none" />

        {/* TOP SECTION: Golden Mandir Icon, Heading & Subtitle */}
        <div className="flex flex-col items-center text-center mb-5 sm:mb-6">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3">
            <img
              src="/assets/temple-logo.png"
              alt="BharatVerse Mandir Logo"
              className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(245,185,66,0.7)]"
            />
          </div>

          <h3 className="font-serif-title font-bold text-xl sm:text-2xl text-white tracking-wide">
            {isHindi ? 'भारतवर्ष में लॉग इन करें' : 'Login to BharatVerse'}
          </h3>
          <p className="text-xs text-[#D1D5DB] mt-1 font-normal">
            {isHindi ? 'समय के माध्यम से अपनी ऐतिहासिक यात्रा जारी रखें' : 'Continue your journey through time'}
          </p>
        </div>

        {/* USER TYPE SELECTION: Student / Explorer & Admin */}
        <div className="grid grid-cols-2 gap-2.5 p-1 rounded-xl bg-[#050D18]/80 border border-white/10 mb-5">
          <button
            type="button"
            onClick={() => {
              setUserType('student');
              setErrors({});
            }}
            className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
              userType === 'student'
                ? 'bg-[#F5B942] text-[#050D18] shadow-md'
                : 'text-[#D1D5DB] hover:text-white hover:bg-white/5'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{isHindi ? 'विद्यार्थी / अन्वेषक' : 'Student / Explorer'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setUserType('admin');
              setErrors({});
            }}
            className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
              userType === 'admin'
                ? 'bg-[#F5B942] text-[#050D18] shadow-md'
                : 'text-[#D1D5DB] hover:text-white hover:bg-white/5'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isHindi ? 'प्रशासक' : 'Admin'}</span>
          </button>
        </div>

        {/* Informative Status Banner (Backend Notice or Validation Result) */}
        <AnimatePresence>
          {statusBanner && (
            statusBanner.type === 'auth-required' ? (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="auth-required-alert mb-4 p-4 rounded-[16px] border border-[#dc4545] bg-[rgba(100,20,25,0.22)] text-white text-xs text-left relative flex items-start gap-3 shadow-[0_4px_20px_rgba(220,69,69,0.18)]"
                role="alert"
              >
                <AlertCircle className="alert-icon w-5 h-5 shrink-0 mt-0.5 text-[#ff5252]" />
                <div className="flex-1 pr-4">
                  <h3 className="font-bold text-xs uppercase tracking-wider block text-[#ff6262] font-serif-title">
                    {statusBanner.title || 'SIGN IN REQUIRED'}
                  </h3>
                  <p className="text-[#ffc4c4] text-xs leading-relaxed block mt-1">
                    {statusBanner.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatusBanner(null)}
                  className="close-btn absolute top-3 right-3 text-[#ff7777] hover:text-white p-1 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                  aria-label="Close sign in alert"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`mb-4 p-3 rounded-xl border text-xs text-left relative flex items-start gap-2.5 ${
                  statusBanner.type === 'warn'
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-200'
                    : statusBanner.type === 'success'
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                    : 'bg-red-500/15 border-red-500/50 text-red-200'
                }`}
              >
                {statusBanner.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                )}
                <div className="flex-1 pr-4">
                  <span className="font-bold block text-white text-[11px] uppercase tracking-wider">{statusBanner.title}</span>
                  <span className="text-[#D1D5DB] text-xs leading-relaxed block mt-0.5">{statusBanner.text}</span>
                </div>
                <button
                  onClick={() => setStatusBanner(null)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )
          )}
        </AnimatePresence>

        {/* LOGIN FORM */}
        <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
          {/* Field 1: Email Address */}
          <div>
            <label className="block text-xs font-semibold text-[#D1D5DB] mb-1.5">
              {isHindi ? 'ईमेल पता' : 'Email Address'}
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
                }}
                placeholder={isHindi ? 'अपना ईमेल दर्ज करें' : 'Enter your email'}
                className={`w-full bg-[#050D18]/80 border ${
                  errors.email ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-[#F5B942]'
                } rounded-xl pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#F5B942]/40 transition-colors`}
              />
            </div>
            {errors.email && (
              <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Field 2: Password */}
          <div>
            <label className="block text-xs font-semibold text-[#D1D5DB] mb-1.5">
              {isHindi ? 'पासवर्ड' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
                }}
                placeholder={isHindi ? 'अपना पासवर्ड दर्ज करें' : 'Enter your password'}
                className={`w-full bg-[#050D18]/80 border ${
                  errors.password ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-[#F5B942]'
                } rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#F5B942]/40 transition-colors`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                title={showPassword ? (isHindi ? 'पासवर्ड छिपाएँ' : 'Hide password') : (isHindi ? 'पासवर्ड दिखाएँ' : 'Show password')}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <button
                type="button"
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                  rememberMe
                    ? 'bg-[#F5B942] border-[#F5B942] text-[#050D18]'
                    : 'bg-[#050D18] border-white/20 text-transparent'
                }`}
              >
                <Check className="w-3 h-3 stroke-[3]" />
              </button>
              <span className="text-[#D1D5DB] font-medium">{isHindi ? 'मुझे याद रखें' : 'Remember me'}</span>
            </label>

            <button
              type="button"
              onClick={() => setForgotModalOpen(true)}
              className="text-[#F5B942] hover:text-[#E9A52D] hover:underline font-semibold cursor-pointer"
            >
              {isHindi ? 'पासवर्ड भूल गए?' : 'Forgot Password?'}
            </button>
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading || googleLoading || githubLoading}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] hover:from-[#FDE047] hover:to-[#F5B942] text-[#050D18] font-bold text-xs sm:text-sm tracking-wide shadow-[0_4px_18px_rgba(245,185,66,0.35)] hover:shadow-[0_6px_25px_rgba(245,185,66,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 mt-2 cursor-pointer ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isHindi ? 'भारतवर्ष में लॉग इन हो रहे हैं...' : 'Signing in to BharatVerse...'}</span>
              </>
            ) : (
              <>
                <span>{isHindi ? 'लॉग इन' : 'Login'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* SEPARATOR: OR */}
        <div className="relative my-4 flex items-center justify-center">
          <div className="w-full border-t border-white/10" />
          <span className="absolute bg-[#071827] px-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">
            {isHindi ? 'अथवा' : 'OR'}
          </span>
        </div>

        {/* SOCIAL LOGIN BUTTONS */}
        <div className="space-y-2.5">
          {/* Google Button */}
          <button
            type="button"
            disabled={googleLoading || githubLoading || loading}
            onClick={() => handleSocialLogin('Google')}
            className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-xl border border-white/15 hover:border-white/30 bg-[#050D18]/70 hover:bg-[#050D18] text-white text-xs font-semibold transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {googleLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#F5B942]" />
                <span className="text-[#F5B942]">{isHindi ? 'गूगल से जुड़ रहे हैं...' : 'Connecting with Google...'}</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                  <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.4-.4-2.2s.2-1.5.4-2.2L1.9 7.5C.7 9.8 0 12.4 0 15.2s.7 5.4 1.9 7.7l3.7-2.9z" />
                  <path fill="#34A853" d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z" />
                </svg>
                <span>{isHindi ? 'गूगल के साथ जारी रखें' : 'Continue with Google'}</span>
              </>
            )}
          </button>

          {/* GitHub Button */}
          <button
            type="button"
            disabled={googleLoading || githubLoading || loading}
            onClick={() => handleSocialLogin('GitHub')}
            className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-xl border border-white/15 hover:border-white/30 bg-[#050D18]/70 hover:bg-[#050D18] text-white text-xs font-semibold transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {githubLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#F5B942]" />
                <span className="text-[#F5B942]">{isHindi ? 'गिटहब से जुड़ रहे हैं...' : 'Connecting with GitHub...'}</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>{isHindi ? 'गिटहब के साथ जारी रखें' : 'Continue with GitHub'}</span>
              </>
            )}
          </button>
        </div>

        {/* BOTTOM TEXT: Create New Account */}
        <div className="mt-5 text-center text-xs text-[#D1D5DB]">
          <span>{isHindi ? 'खाता नहीं है?' : "Don't have an account?"} </span>
          <Link
            to="/register"
            className="text-[#F5B942] hover:text-[#E9A52D] font-bold hover:underline ml-1"
          >
            {isHindi ? 'नया खाता बनाएं' : 'Create New Account'}
          </Link>
        </div>

        {/* Traditional Indian decorative golden border at the bottom */}
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-[#F5B942] to-transparent opacity-80" />
      </div>
    </div>
  );
};

export default LoginForm;
