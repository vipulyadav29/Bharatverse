import React from 'react';
import { BookOpen, Trophy, Shield, Gamepad2, MapPin, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ICON_MAP = {
  BookOpen,
  Trophy,
  Shield,
  Gamepad2,
  MapPin,
  Star,
};

const CATEGORY_COLORS = {
  Learning: {
    border: 'border-orange-500/30 hover:border-orange-500/60',
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    bar: 'from-orange-500 to-amber-400',
  },
  Quizzes: {
    border: 'border-yellow-500/30 hover:border-yellow-500/60',
    bg: 'bg-yellow-500/10',
    text: 'text-yellow-400',
    bar: 'from-yellow-500 to-amber-300',
  },
  Quests: {
    border: 'border-emerald-500/30 hover:border-emerald-500/60',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    bar: 'from-emerald-500 to-teal-400',
  },
  Games: {
    border: 'border-blue-500/30 hover:border-blue-500/60',
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    bar: 'from-blue-500 to-cyan-400',
  },
  Exploration: {
    border: 'border-cyan-500/30 hover:border-cyan-500/60',
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-400',
    bar: 'from-cyan-500 to-teal-400',
  },
  'XP Milestones': {
    border: 'border-pink-500/30 hover:border-pink-500/60',
    bg: 'bg-pink-500/10',
    text: 'text-pink-400',
    bar: 'from-pink-500 to-rose-400',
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

const AchievementCategories = ({ categories = [], selectedCategory, onSelectCategory }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span>{isHindi ? 'श्रेणी प्रवीणता' : 'Category Mastery'}</span>
          </h2>
          <p className="text-xs text-slate-400">
            {isHindi
              ? 'विभिन्न ऐतिहासिक विषयों में अपने बैज संग्रह की प्रगति ट्रैक करें'
              : 'Track your badge collection progress across different historical disciplines'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {categories.map((cat) => {
          const IconComponent = ICON_MAP[cat.icon] || Trophy;
          const colorStyles = CATEGORY_COLORS[cat.category] || {
            border: 'border-amber-500/30 hover:border-amber-500/60',
            bg: 'bg-amber-500/10',
            text: 'text-amber-400',
            bar: 'from-amber-500 to-yellow-400',
          };
          const isSelected = selectedCategory === cat.category;
          const label = isHindi ? (CATEGORY_TRANSLATIONS[cat.category] || cat.category) : cat.category;

          return (
            <button
              key={cat.category}
              type="button"
              onClick={() => onSelectCategory(isSelected ? 'All' : cat.category)}
              className={`text-left rounded-2xl p-4 transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                isSelected
                  ? 'bg-slate-800/90 border-2 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.25)] -translate-y-1'
                  : `bg-slate-900/80 border ${colorStyles.border} hover:-translate-y-0.5 hover:shadow-lg`
              }`}
            >
              {/* Category Icon & Percentage */}
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${colorStyles.bg} ${colorStyles.text}`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
                <span className={`text-xs font-bold ${colorStyles.text}`}>
                  {cat.percentage}%
                </span>
              </div>

              {/* Title & Count */}
              <h3 className="font-bold text-sm text-white mb-0.5 truncate group-hover:text-amber-300 transition-colors">
                {label}
              </h3>
              <p className="text-[11px] text-slate-400 mb-3">
                {cat.unlockedCount} / {cat.totalCount} {isHindi ? 'अनलॉक' : 'Unlocked'}
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${colorStyles.bar} transition-all duration-500`}
                  style={{ width: `${Math.max(4, Math.min(100, cat.percentage))}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementCategories;
