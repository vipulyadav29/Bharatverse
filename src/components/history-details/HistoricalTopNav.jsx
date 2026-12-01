import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, Share2, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const HistoricalTopNav = ({
  scrollProgress = 0,
  isBookmarked = false,
  onToggleBookmark,
  onShare,
  shareCopied = false,
}) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <header id="historical-toolbar" className="sticky top-0 z-40 w-full h-[52px] bg-[#050D18] border-b border-[#F5B942]/20 px-3 sm:px-6 transition-all flex items-center shadow-md">
      {/* Scroll Progress Bar running along the very top edge */}
      <div
        className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-[#F5B942] via-amber-400 to-yellow-200 transition-all duration-150 shadow-[0_0_8px_rgba(245,185,66,0.8)]"
        style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
      />

      <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate('/learn-history')}
          className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#F5B942]/15 border border-white/10 hover:border-[#F5B942]/40 text-gray-200 hover:text-[#F5B942] transition-all cursor-pointer text-xs sm:text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="hidden sm:inline">{t('historyDetails.backButton', 'Back to Indian History Timeline')}</span>
          <span className="sm:hidden">{t('historyDetails.timeline', 'Timeline')}</span>
        </button>

        {/* Reading Metrics & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Reading Estimate */}
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
            <Clock className="w-3.5 h-3.5 text-[#F5B942]" />
            <span>~15 min</span>
          </div>

          {/* Reading Progress Percentage */}
          <div className="text-xs font-mono font-bold text-[#F5B942] bg-[#F5B942]/10 border border-[#F5B942]/30 px-2 py-1 rounded-md">
            {Math.round(scrollProgress)}%
          </div>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={onToggleBookmark}
            title={isBookmarked ? t('historyDetails.bookmarked', 'Remove from saved bookmarks') : t('historyDetails.bookmarkDossier', 'Save to bookmarks')}
            className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
              isBookmarked
                ? 'bg-[#F5B942] text-[#050D18] border-[#F5B942] shadow-[0_0_12px_rgba(245,185,66,0.6)] font-bold'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border-white/10'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isBookmarked ? t('historyDetails.bookmarked', 'Saved') : t('historyDetails.bookmarkDossier', 'Bookmark')}</span>
          </button>

          {/* Share Button */}
          <button
            type="button"
            onClick={onShare}
            title={t('historyDetails.shareDossier', 'Share this historical dossier')}
            className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-[#F5B942] border border-white/10 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">{t('historyDetails.shareDossier', 'Share')}</span>
            {shareCopied && (
              <span className="absolute -bottom-8 right-0 bg-[#F5B942] text-[#050D18] text-[11px] font-bold px-2 py-0.5 rounded shadow-lg whitespace-nowrap animate-bounce">
                {t('historyDetails.shareSuccess', 'Link Copied!')}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default HistoricalTopNav;
