import React from 'react';
import {
  BookOpen,
  Award,
  Sparkles,
  Scroll,
  MapPin,
  Compass,
  Eye,
  Trophy,
  Shield,
  Search,
  Zap,
  Gamepad2,
  Crown,
  Swords,
  Landmark,
  Star,
  Lock,
  CheckCircle2,
  Calendar,
  Target,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedAchievement } from '../../utils/dynamicTranslations';

const ICON_MAP = {
  BookOpen,
  Award,
  Sparkles,
  Scroll,
  MapPin,
  Compass,
  Eye,
  Trophy,
  Shield,
  Search,
  Zap,
  Gamepad2,
  Crown,
  Swords,
  Landmark,
  Star,
};

const CATEGORY_COLORS = {
  Learning: {
    badge: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    glow: 'rgba(249, 115, 22, 0.25)',
  },
  Quizzes: {
    badge: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
    glow: 'rgba(234, 179, 8, 0.25)',
  },
  Quests: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    glow: 'rgba(16, 185, 129, 0.25)',
  },
  Games: {
    badge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    glow: 'rgba(59, 130, 246, 0.25)',
  },
  Exploration: {
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    glow: 'rgba(6, 182, 212, 0.25)',
  },
  'XP Milestones': {
    badge: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    glow: 'rgba(236, 72, 153, 0.25)',
  },
};

const CATEGORY_TRANSLATIONS = {
  Learning: 'अध्ययन',
  Quizzes: 'प्रश्नोत्तरी',
  Quests: 'अभियान',
  Games: 'खेल',
  Exploration: 'अन्वेषण',
  'XP Milestones': 'XP पड़ाव',
};

const formatDate = (dateStr, isHindi) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const AchievementCard = ({ achievement }) => {
  const { isHindi } = useLanguage();
  if (!achievement) return null;

  const translatedAch = getTranslatedAchievement(achievement, isHindi);

  const {
    name,
    description,
    category,
    requirement,
    icon,
    color,
    points = 50,
    isUnlocked = false,
    progress = 0,
    target = 1,
    unlockedAt,
  } = translatedAch;

  const IconComponent = ICON_MAP[icon] || Trophy;
  const categoryStyle = CATEGORY_COLORS[achievement.category] || CATEGORY_COLORS['XP Milestones'];
  const categoryLabel = isHindi ? (CATEGORY_TRANSLATIONS[achievement.category] || category) : category;
  const percentage = Math.min(100, Math.round((progress / (target || 1)) * 100));

  return (
    <div
      className={`relative rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between overflow-hidden group ${
        isUnlocked
          ? 'bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-amber-950/25 border border-amber-500/40 shadow-lg hover:shadow-[0_0_25px_rgba(245,158,11,0.25)] hover:border-amber-400 -translate-y-0.5'
          : 'bg-slate-900/70 border border-slate-800/90 hover:border-slate-700 opacity-95'
      }`}
    >
      {/* Top Header: Badge Frame, Status & XP Reward */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3.5">
          {/* Badge Icon Frame */}
          <div className="relative">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isUnlocked
                  ? 'bg-gradient-to-br from-amber-500/20 to-yellow-500/10 border-2 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.35)] group-hover:scale-105'
                  : 'bg-slate-800/90 border border-slate-700 text-slate-500'
              }`}
            >
              <IconComponent
                className={`w-7 h-7 ${isUnlocked ? 'text-amber-400 drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)]' : 'text-slate-500'}`}
                style={{ color: isUnlocked ? color || '#F59E0B' : undefined }}
              />
            </div>

            {/* Unlocked / Locked mini status indicator */}
            <div className="absolute -bottom-1 -right-1">
              {isUnlocked ? (
                <div className="w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center shadow" title={isHindi ? 'अनलॉक' : 'Unlocked'}>
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-950 stroke-[3]" />
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full bg-slate-700 border-2 border-slate-900 flex items-center justify-center shadow" title={isHindi ? 'बंद' : 'Locked'}>
                  <Lock className="w-3 h-3 text-slate-400" />
                </div>
              )}
            </div>
          </div>

          {/* XP Reward & Category Badge */}
          <div className="flex flex-col items-end gap-1.5">
            <div
              className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                isUnlocked
                  ? 'bg-amber-500/20 text-yellow-300 border border-amber-500/40 shadow-sm'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>+{points} XP</span>
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${categoryStyle.badge}`}
            >
              {categoryLabel}
            </span>
          </div>
        </div>

        {/* Title & Description */}
        <div className="mb-3">
          <h3
            className={`font-bold text-base mb-1 transition-colors ${
              isUnlocked ? 'text-white group-hover:text-amber-300' : 'text-slate-200'
            }`}
          >
            {name}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Unlock Requirement Info */}
        {(requirement || target) && (
          <div className="mb-3 px-2.5 py-1.5 rounded-xl bg-slate-800/40 border border-slate-700/50 flex items-center gap-2 text-[11px] text-slate-300">
            <Target className="w-3.5 h-3.5 text-amber-400/80 shrink-0" />
            <span className="truncate">
              <strong className="text-slate-400 font-medium">{isHindi ? 'शर्त: ' : 'Requirement: '}</strong>
              {requirement || `${isHindi ? 'लक्ष्य: ' : 'Target: '}${target}`}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Footer: Progress Bar or Unlocked Status & Date */}
      <div className="mt-auto pt-3 border-t border-slate-800/80">
        {isUnlocked ? (
          <div className="flex items-center justify-between text-[11px]">
            <span className="flex items-center gap-1.5 font-bold text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isHindi ? 'अनलॉक किया गया' : 'Unlocked'}</span>
            </span>
            {unlockedAt && (
              <span className="flex items-center gap-1 text-slate-400 text-[11px]">
                <Calendar className="w-3 h-3 text-slate-500" />
                <span>{formatDate(unlockedAt, isHindi)}</span>
              </span>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-slate-500" />
                <span>{isHindi ? 'प्रगति' : 'Progress'}</span>
              </span>
              <span className="font-semibold text-slate-200">
                {progress} / {target} ({percentage}%)
              </span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden border border-slate-700/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-500"
                style={{ width: `${Math.max(4, Math.min(100, percentage))}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AchievementCard;
