import React, { useState, useMemo } from 'react';
import AchievementCard from './AchievementCard';
import { Search, Filter, Trophy, Sparkles, ArrowRight, BookOpen, Shield, Gamepad2, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const TABS = [
  'All',
  'Learning',
  'Quizzes',
  'Quests',
  'Games',
  'Exploration',
  'XP Milestones',
];

const TAB_TRANSLATIONS = {
  All: 'सभी उपलब्धियां',
  Learning: 'अध्ययन',
  Quizzes: 'प्रश्नोत्तरी',
  Quests: 'अभियान',
  Games: 'खेल',
  Exploration: 'अन्वेषण',
  'XP Milestones': 'XP पड़ाव',
};

const CATEGORY_ACTION_MAP = {
  Learning: {
    path: '/learn-history',
    labelEn: 'Explore History Lessons',
    labelHi: 'इतिहास पाठ देखें',
    icon: BookOpen,
  },
  Quizzes: {
    path: '/learn-history',
    labelEn: 'Take History Quizzes',
    labelHi: 'प्रश्नोत्तरी में भाग लें',
    icon: Trophy,
  },
  Quests: {
    path: '/bharatquest',
    labelEn: 'Embark on Quests',
    labelHi: 'ऐतिहासिक अभियान शुरू करें',
    icon: Shield,
  },
  Games: {
    path: '/bharat-games',
    labelEn: 'Play Ancient Games',
    labelHi: 'प्राचीन भारतीय खेल खेलें',
    icon: Gamepad2,
  },
  Exploration: {
    path: '/explore-bharat',
    labelEn: 'Explore Monuments',
    labelHi: 'विरासत स्थलों का अन्वेषण करें',
    icon: MapPin,
  },
  'XP Milestones': {
    path: '/dashboard',
    labelEn: 'Go to Dashboard',
    labelHi: 'डैशबोर्ड पर जाएं',
    icon: Star,
  },
};

export const AchievementSkeleton = () => (
  <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 flex flex-col justify-between animate-pulse min-h-[220px]">
    <div>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="w-14 h-14 rounded-2xl bg-slate-800" />
        <div className="flex flex-col items-end gap-1.5">
          <div className="w-16 h-5 rounded-full bg-slate-800" />
          <div className="w-12 h-4 rounded-full bg-slate-800/80" />
        </div>
      </div>
      <div className="w-3/4 h-5 rounded bg-slate-800 mb-2" />
      <div className="w-full h-3 rounded bg-slate-800/60 mb-1.5" />
      <div className="w-2/3 h-3 rounded bg-slate-800/60 mb-4" />
      <div className="w-full h-7 rounded-xl bg-slate-800/40" />
    </div>
    <div className="mt-4 pt-3 border-t border-slate-800/80">
      <div className="w-full h-2 rounded bg-slate-800" />
    </div>
  </div>
);

const AchievementGrid = ({
  achievements = [],
  selectedCategory = 'All',
  onSelectCategory,
  loading = false,
}) => {
  const { isHindi } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'unlocked' | 'locked'

  // Counts per tab
  const tabCounts = useMemo(() => {
    const counts = { All: achievements.length };
    TABS.forEach((t) => {
      if (t !== 'All') {
        counts[t] = achievements.filter((a) => a.category === t).length;
      }
    });
    return counts;
  }, [achievements]);

  // Filtered achievements
  const filteredAchievements = useMemo(() => {
    return achievements.filter((item) => {
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      // Status filter
      if (statusFilter === 'unlocked' && !item.isUnlocked) return false;
      if (statusFilter === 'locked' && item.isUnlocked) return false;

      // Search term
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchName = item.name?.toLowerCase().includes(query);
        const matchDesc = item.description?.toLowerCase().includes(query);
        const matchCat = item.category?.toLowerCase().includes(query);
        const matchReq = item.requirement?.toLowerCase().includes(query);
        if (!matchName && !matchDesc && !matchCat && !matchReq) return false;
      }

      return true;
    });
  }, [achievements, selectedCategory, statusFilter, searchTerm]);

  const activeCategoryAction = CATEGORY_ACTION_MAP[selectedCategory] || {
    path: '/dashboard',
    labelEn: 'Explore BharatVerse',
    labelHi: 'भारतवर्ष का अन्वेषण करें',
    icon: Sparkles,
  };
  const ActionIcon = activeCategoryAction.icon;

  return (
    <div className="mb-10">
      {/* Top Filter Bar: Tabs & Search/Status controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-thin scrollbar-thumb-slate-700 max-w-full">
          {TABS.map((tab) => {
            const isActive = selectedCategory === tab;
            const count = tabCounts[tab] || 0;
            const label = isHindi ? TAB_TRANSLATIONS[tab] : tab;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectCategory(tab)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Status Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isHindi ? 'उपलब्धि खोजें...' : 'Search achievements...'}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-all"
            />
          </div>

          {/* Status Filter Toggle */}
          <div className="flex items-center p-0.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1 rounded-lg transition-all font-medium cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-amber-500/20 text-yellow-300 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isHindi ? 'सभी' : 'All'}
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('unlocked')}
              className={`px-2.5 py-1 rounded-lg transition-all font-medium cursor-pointer ${
                statusFilter === 'unlocked'
                  ? 'bg-emerald-500/20 text-emerald-300 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isHindi ? 'अनलॉक' : 'Unlocked'}
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('locked')}
              className={`px-2.5 py-1 rounded-lg transition-all font-medium cursor-pointer ${
                statusFilter === 'locked'
                  ? 'bg-slate-800 text-slate-200 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isHindi ? 'बंद' : 'Locked'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid or Loading / Empty State */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <AchievementSkeleton key={i} />
          ))}
        </div>
      ) : filteredAchievements.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredAchievements.map((ach) => (
            <AchievementCard key={ach.badgeId || ach._id} achievement={ach} />
          ))}
        </div>
      ) : (
        /* Empty State with Action button to explore that category */
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-8 sm:p-12 text-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto mb-4 shadow-inner">
            <Trophy className="w-8 h-8 opacity-70" />
          </div>

          <h3 className="text-white font-bold text-lg mb-2">
            {isHindi ? 'कोई उपलब्धि नहीं मिली' : 'No Achievements Found'}
          </h3>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
            {searchTerm.trim()
              ? isHindi
                ? `"${searchTerm}" से मेल खाती कोई उपलब्धि उपलब्ध नहीं है। कृपया भिन्न खोज शब्द आज़माएं।`
                : `No achievements match the search "${searchTerm}". Try another keyword or clear the search.`
              : isHindi
              ? `इस श्रेणी में अभी तक कोई उपलब्धि नहीं है। अपनी यात्रा शुरू करें और बैज अनलॉक करें!`
              : `You have not unlocked any achievements in this category yet. Start your journey and earn your first badge!`}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {searchTerm.trim() ? (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow-md cursor-pointer"
              >
                {isHindi ? 'खोज साफ़ करें' : 'Clear Search'}
              </button>
            ) : (
              <Link
                to={activeCategoryAction.path}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <ActionIcon className="w-4 h-4" />
                <span>{isHindi ? activeCategoryAction.labelHi : activeCategoryAction.labelEn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}

            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-semibold text-xs border border-slate-700 transition-all cursor-pointer"
              >
                {isHindi ? 'सभी उपलब्धियां देखें' : 'View All Achievements'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementGrid;
