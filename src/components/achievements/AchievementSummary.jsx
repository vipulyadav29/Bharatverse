import React from 'react';
import { Award, Zap, Lock, CheckCircle2, User as UserIcon, Trophy } from 'lucide-react';
import { getProfileImageUrl } from '../../utils/imageUrl';
import { useLanguage } from '../../context/LanguageContext';

const AchievementSummary = ({ summary }) => {
  const { isHindi } = useLanguage();
  if (!summary) return null;

  const {
    user = {},
    totalAchievements = summary.totalBadges || 22,
    totalBadges = 22,
    unlockedAchievements = summary.totalUnlocked || 0,
    totalUnlocked = 0,
    lockedAchievements = Math.max(0, (summary.totalAchievements || summary.totalBadges || 22) - (summary.unlockedAchievements || summary.totalUnlocked || 0)),
    completionPercentage = 0,
    totalPoints = 0,
    totalXP = summary.totalXP || totalPoints || 0,
  } = summary;

  const photoUrl = getProfileImageUrl(user.profilePhoto || user.profileImage);
  const effectiveTotal = totalAchievements || totalBadges || 22;
  const effectiveUnlocked = unlockedAchievements || totalUnlocked || 0;
  const effectiveLocked = lockedAchievements;

  return (
    <div className="space-y-4 mb-6">
      {/* Top Overview Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {/* 1. Dynamic User Profile Card */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 p-4 shadow-lg backdrop-blur-md transition-all duration-300 flex items-center gap-3">
          <div className="relative shrink-0">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={user.fullName || user.username}
                className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center border-2 border-amber-400/50 shadow-md">
                <UserIcon className="w-5 h-5 text-white" />
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 bg-amber-500 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full border border-slate-900 shadow">
              Lv.{user.level || 1}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-sm truncate">{user.fullName || (isHindi ? 'भारत अन्वेषक' : 'Bharat Explorer')}</h3>
            <p className="text-amber-400/90 text-xs font-medium truncate">@{user.username || 'explorer'}</p>
            <div className="mt-1">
              <span className="inline-block px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-semibold text-amber-300 truncate max-w-[140px]">
                {user.levelTitle || (isHindi ? 'इतिहास अन्वेषक' : 'History Explorer')}
              </span>
            </div>
          </div>
        </div>

        {/* 2. Overall Completion Percentage Card */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 p-4 shadow-lg backdrop-blur-md transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {isHindi ? 'कुल पूर्णता' : 'Completion'}
              </span>
              <span className="text-xs font-black text-amber-400">{completionPercentage}%</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-white">{completionPercentage}%</span>
              <span className="text-[11px] text-slate-400">{isHindi ? 'प्रगति' : 'Overall'}</span>
            </div>
          </div>
          {/* Progress Bar */}
          <div className="mt-2.5 w-full bg-slate-800 rounded-full h-2 overflow-hidden p-0.5 border border-slate-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-700 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
              style={{ width: `${Math.max(4, Math.min(100, completionPercentage))}%` }}
            />
          </div>
        </div>

        {/* 3. Unlocked Achievements Card */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 p-4 shadow-lg backdrop-blur-md transition-all duration-300 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
              {isHindi ? 'अनलॉक उपलब्धियां' : 'Unlocked'}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-emerald-400">{effectiveUnlocked}</span>
              <span className="text-xs text-slate-400">/ {effectiveTotal}</span>
            </div>
            <span className="text-[11px] text-emerald-400/80 mt-0.5 block font-medium">
              {isHindi ? 'अर्जित सम्मान' : 'Honors Earned'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-inner shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        {/* 4. Locked Achievements Card */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 p-4 shadow-lg backdrop-blur-md transition-all duration-300 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
              {isHindi ? 'शेष उपलब्धियां' : 'Locked'}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-slate-300">{effectiveLocked}</span>
              <span className="text-xs text-slate-400">{isHindi ? 'अनलॉक शेष' : 'Remaining'}</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              {isHindi ? 'अनलॉक हेतु तैयार' : 'Ready to unlock'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 shadow-inner shrink-0">
            <Lock className="w-5 h-5" />
          </div>
        </div>

        {/* 5. Total XP Earned Card */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 p-4 shadow-lg backdrop-blur-md transition-all duration-300 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
              {isHindi ? 'कुल अर्जित XP' : 'Total XP Earned'}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-yellow-400">{totalXP || totalPoints}</span>
              <span className="text-xs text-amber-300/80">XP</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              {isHindi ? 'विरासत एवं अध्ययन से' : 'Mastery Points'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400 shadow-inner shrink-0">
            <Zap className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementSummary;
