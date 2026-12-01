import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { WifiOff, RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';

const ConnectionBanner = () => {
  const { isBackendConnected, isReconnecting, retryConnection, isAuthenticated } = useAuth();
  const { isHindi } = useLanguage();
  const [showRestoredNotice, setShowRestoredNotice] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!isBackendConnected) {
      setWasOffline(true);
      setShowRestoredNotice(false);
    } else if (wasOffline) {
      // Just reconnected!
      setShowRestoredNotice(true);
      const timer = setTimeout(() => {
        setShowRestoredNotice(false);
        setWasOffline(false);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isBackendConnected, wasOffline]);

  // If connected and no restored notice, render nothing
  if (isBackendConnected && !showRestoredNotice) {
    return null;
  }

  // Restored Notice (Green banner)
  if (showRestoredNotice) {
    return (
      <aside
        role="status"
        aria-live="polite"
        className="w-full bg-emerald-600/90 text-white text-xs sm:text-sm font-medium py-2 px-3 sm:px-6 shadow-md border-b border-emerald-400/40 flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-300 z-50 sticky top-0"
      >
        <div className="flex items-center gap-2 mx-auto">
          <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0 animate-bounce" />
          <span>
            {isHindi
              ? 'भारतवर्ष बैकएंड सर्वर से पुनः कनेक्ट हो गया! आपका सत्र सुरक्षित और सिंक है।'
              : 'Connected to BharatVerse backend. Session verified and synchronized!'}
          </span>
        </div>
      </aside>
    );
  }

  // Offline / Reconnecting Banner (Amber / Gold)
  return (
    <aside
      role="alert"
      aria-live="assertive"
      className="w-full bg-[#181205] text-[#F5B942] text-xs sm:text-sm font-medium py-2 sm:py-2.5 px-3 sm:px-6 shadow-lg border-b border-[#F5B942]/30 flex flex-wrap items-center justify-between gap-2.5 z-50 sticky top-0 backdrop-blur-md"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
        </span>
        <WifiOff className="w-4 h-4 text-[#F5B942] shrink-0" />
        <span className="truncate">
          {isHindi
            ? 'सर्वर से कनेक्शन अस्थायी रूप से रुक गया है। आपका सत्र सुरक्षित है — पुनः कनेक्शन का प्रयास किया जा रहा है...'
            : 'Backend connection temporarily paused. Offline mode active — your session is preserved.'}
        </span>
        {isAuthenticated && (
          <span className="hidden md:inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-[#F5B942]/15 border border-[#F5B942]/30 text-[#FDE047]">
            <ShieldCheck className="w-3 h-3 text-[#F5B942]" />
            {isHindi ? 'सत्र सुरक्षित' : 'Session Retained'}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0 ml-auto">
        <button
          type="button"
          onClick={retryConnection}
          disabled={isReconnecting}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F5B942]/20 hover:bg-[#F5B942]/30 active:scale-95 text-[#F5B942] hover:text-[#FDE047] text-xs font-semibold border border-[#F5B942]/40 transition-all cursor-pointer disabled:opacity-50"
          title={isHindi ? 'सर्वर से पुनः कनेक्ट करें' : 'Retry server connection'}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isReconnecting ? 'animate-spin' : ''}`} />
          <span>{isReconnecting ? (isHindi ? 'कनेक्ट हो रहा है...' : 'Reconnecting...') : (isHindi ? 'पुनः प्रयास' : 'Retry Now')}</span>
        </button>
      </div>
    </aside>
  );
};

export default ConnectionBanner;
