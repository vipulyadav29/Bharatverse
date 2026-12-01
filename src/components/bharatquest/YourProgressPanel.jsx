import React from 'react';
import { Trophy, Flame, Crown, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const YourProgressPanel = ({ progress }) => {
  const { isHindi } = useLanguage();
  // Safe defaults if loading or empty, calculated from database records
  const percentage = typeof progress?.completionPercentage === 'number' ? progress.completionPercentage : 0;
  const completed = typeof progress?.completedQuests === 'number' ? progress.completedQuests : 0;
  const total = typeof progress?.totalQuests === 'number' ? progress.totalQuests : 32;
  const badges = typeof progress?.totalBadges === 'number' ? progress.totalBadges : 0;
  const streak = typeof progress?.currentStreak === 'number' ? progress.currentStreak : 1;
  const rank = typeof progress?.globalRank === 'number' ? progress.globalRank : 1;
  const totalXP = typeof progress?.totalXP === 'number' ? progress.totalXP : 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#071829] shadow-lg p-4 sm:p-5 text-left space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <h3 className="text-base font-bold text-white font-serif tracking-tight flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F5B942]" />
          {isHindi ? 'आपकी प्रगति' : 'Your Progress'}
        </h3>
        <span className="text-[11px] font-semibold text-[#F5B942] bg-[#F5B942]/10 border border-[#F5B942]/30 px-2 py-0.5 rounded-full">
          {totalXP} XP
        </span>
      </div>

      {/* Completion Percentage Bar & Stats */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-300 font-medium">
            {isHindi ? 'खोज पूर्णता' : 'Quest Completion'}
          </span>
          <span className="text-[#F5B942] font-bold text-sm">{percentage}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#F5B942] to-[#E9A52D] rounded-full transition-all duration-700 ease-out shadow-[0_0_12px_rgba(245,185,66,0.5)]"
            style={{ width: `${Math.max(4, Math.min(100, percentage))}%` }}
          />
        </div>

        <p className="text-[11px] text-gray-400 text-right">
          {isHindi ? (
            <>
              कुल <span className="text-white font-semibold">{total}</span> में से{' '}
              <span className="text-white font-semibold">{completed}</span> खोजें पूर्ण
            </>
          ) : (
            <>
              <span className="text-white font-semibold">{completed}</span> of{' '}
              <span className="text-white font-semibold">{total}</span> quests completed
            </>
          )}
        </p>
      </div>

      {/* 3 Metric Cards: Badges, Streak, Rank */}
      <div className="grid grid-cols-3 gap-2.5 pt-1">
        {/* Badges */}
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center space-y-1">
          <div className="w-7 h-7 mx-auto rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-base font-extrabold text-white leading-none mt-1">{badges}</p>
          <p className="text-[10px] text-gray-400 uppercase tracking-wider">
            {isHindi ? 'पदक' : 'Badges'}
          </p>
        </div>

        {/* Streak */}
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center space-y-1">
          <div className="w-7 h-7 mx-auto rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
          </div>
          <p className="text-base font-extrabold text-white leading-none mt-1">{streak}</p>
          <p className="text-[10px] text-gray-400 uppercase tracking-wider">
            {isHindi ? 'निरंतरता' : 'Streak'}
          </p>
        </div>

        {/* Rank */}
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center space-y-1">
          <div className="w-7 h-7 mx-auto rounded-lg bg-[#F5B942]/20 border border-[#F5B942]/40 flex items-center justify-center text-[#F5B942]">
            <Crown className="w-3.5 h-3.5 text-[#F5B942]" />
          </div>
          <p className="text-base font-extrabold text-white leading-none mt-1">#{rank}</p>
          <p className="text-[10px] text-gray-400 uppercase tracking-wider">
            {isHindi ? 'रैंक' : 'Rank'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default YourProgressPanel;
