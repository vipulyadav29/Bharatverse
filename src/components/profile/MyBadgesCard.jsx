import React from 'react';
import {
  Trophy,
  Lock,
  CheckCircle,
  BookOpen,
  Compass,
  Landmark,
  Gamepad2,
  Crown,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedAchievement } from '../../utils/dynamicTranslations';

const BADGE_ICONS = {
  BookOpen,
  Compass,
  Trophy,
  Landmark,
  Gamepad2,
  Crown,
  Sparkles,
};

const MyBadgesCard = ({ achievements = [], onViewAll }) => {
  const { isHindi } = useLanguage();
  // Show up to 6 in preview card
  const displayBadges = achievements.slice(0, 6);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-6 text-left space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <Trophy className="w-5 h-5 text-[#F5B942]" />
          <h3 className="text-lg font-bold text-white font-serif tracking-tight">
            {isHindi ? 'मेरे बैज' : 'My Badges'}
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-[#F5B942] bg-[#F5B942]/10 px-2.5 py-0.5 rounded-full border border-[#F5B942]/30">
            {unlockedCount} / {achievements.length || 8} {isHindi ? 'अनलॉक' : 'Unlocked'}
          </span>
          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              {isHindi ? 'सभी देखें' : 'View All'}
            </button>
          )}
        </div>
      </div>

      {/* Grid of Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {displayBadges.map((rawBadge) => {
          const badge = getTranslatedAchievement(rawBadge, isHindi);
          const IconComponent = BADGE_ICONS[badge.icon] || Trophy;
          const isUnlocked = badge.unlocked;

          return (
            <div
              key={badge._id || badge.badgeId || badge.title}
              className={`p-3.5 rounded-2xl border transition-all duration-200 flex items-start gap-3 ${
                isUnlocked
                  ? 'bg-white/5 border-[#F5B942]/40 shadow-sm hover:border-[#F5B942]'
                  : 'bg-black/30 border-white/5 opacity-60'
              }`}
            >
              {/* Badge Icon circle */}
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  isUnlocked
                    ? 'bg-[#F5B942]/20 border-[#F5B942]/50 text-[#F5B942] shadow-sm'
                    : 'bg-white/5 border-white/10 text-gray-500'
                }`}
              >
                {isUnlocked ? (
                  <IconComponent className="w-5 h-5" />
                ) : (
                  <Lock className="w-4 h-4 text-gray-400" />
                )}
              </div>

              {/* Badge Info */}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <h4
                    className={`text-xs font-bold truncate ${
                      isUnlocked ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {badge.title}
                  </h4>
                  {isUnlocked && (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  )}
                </div>

                <p className="text-[11px] text-gray-400 line-clamp-2 leading-snug">
                  {badge.description}
                </p>

                <div className="text-[10px] text-amber-300/80 font-mono pt-1">
                  {isUnlocked
                    ? badge.unlockedAt
                      ? `${isHindi ? 'अनलॉक: ' : 'Unlocked '}${new Date(badge.unlockedAt).toLocaleDateString(isHindi ? 'hi-IN' : 'en-US')}`
                      : (isHindi ? 'अर्जित' : 'Earned')
                    : (isHindi ? 'प्रगति पर' : 'In Progress')}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyBadgesCard;