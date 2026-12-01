import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Clock, ShieldAlert, LogOut, ArrowRightCircle } from 'lucide-react';

const SessionExpiryModal = () => {
  const {
    showWarningModal,
    countdownSeconds,
    stayLoggedIn,
    logout,
  } = useAuth();
  const { t } = useLanguage();

  if (!showWarningModal) return null;

  // Percentage of the 60s warning remaining
  const percentRemaining = Math.max(0, Math.min(100, Math.round((countdownSeconds / 60) * 100)));

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="session-warning-title"
      aria-describedby="session-warning-desc"
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="w-full max-w-md bg-[#0A1628] border-2 border-[#F5B942]/60 rounded-2xl shadow-[0_0_50px_rgba(245,185,66,0.25)] p-6 text-white relative overflow-hidden"
      >
        {/* Subtle decorative gold ambient glow in corner */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#F5B942]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-[#F5B942]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header with animated Clock icon */}
        <div className="flex items-center gap-3.5 mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#F5B942]/15 border border-[#F5B942]/40 flex items-center justify-center flex-shrink-0 text-[#F5B942]">
            <Clock className="w-6 h-6 animate-pulse text-[#F5B942]" />
          </div>
          <div>
            <h2
              id="session-warning-title"
              className="text-lg font-bold font-serif-title text-[#F5B942] tracking-wide"
            >
              {t('session.warningTitle', 'Your session is about to expire.')}
            </h2>
            <p className="text-xs text-white/60">
              BharatVerse Security & Session Control
            </p>
          </div>
        </div>

        {/* Countdown Highlight Box */}
        <div className="my-5 p-4 rounded-xl bg-[#050D18]/90 border border-[#F5B942]/30 flex flex-col items-center justify-center text-center">
          <div className="text-3xl font-extrabold tracking-wider text-[#F5B942] font-mono mb-1">
            {countdownSeconds}s
          </div>
          <p className="text-sm font-semibold text-white/90">
            {countdownSeconds === 1
              ? t('session.warningCountdownSingular', 'Automatic logout in 1 second.')
              : t('session.warningCountdown', { seconds: countdownSeconds, defaultValue: `Automatic logout in ${countdownSeconds} seconds.` })}
          </p>

          {/* Visual progress bar */}
          <div className="w-full bg-white/10 rounded-full h-1.5 mt-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#F5B942] to-[#E5A832] h-full rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${percentRemaining}%` }}
            />
          </div>
        </div>

        {/* Explanatory notice */}
        <p
          id="session-warning-desc"
          className="text-xs text-white/70 leading-relaxed mb-6 text-center"
        >
          {t(
            'session.warningDescription',
            "You have been inactive. To keep your learning progress and stay signed in, click 'Stay Logged In'."
          )}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={stayLoggedIn}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-[#F5B942] to-[#D49826] hover:from-[#FAD06C] hover:to-[#E5A832] text-[#050D18] font-bold rounded-xl shadow-lg shadow-[#F5B942]/20 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <ArrowRightCircle className="w-4 h-4" />
            <span>{t('session.stayLoggedIn', 'Stay Logged In')}</span>
          </button>

          <button
            type="button"
            onClick={() => logout('manual')}
            className="py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-red-400/50 hover:text-red-300 text-white/80 font-medium rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
          >
            <LogOut className="w-4 h-4" />
            <span>{t('session.logoutNow', 'Logout Now')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionExpiryModal;
