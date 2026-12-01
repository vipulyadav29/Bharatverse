import React from 'react';
import { 
  Trophy, 
  Lock, 
  BookOpen, 
  Landmark, 
  Shield, 
  Crown, 
  Gamepad2, 
  Award, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedAchievement } from '../../utils/dynamicTranslations';

const iconMap = {
  BookOpen,
  Landmark,
  Shield,
  Crown,
  Gamepad2,
  Award,
};

const AchievementSection = ({ achievements = [] }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#071827]/90 backdrop-blur-xl border border-white/10 shadow-lg flex flex-col justify-between select-none text-left h-full">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F5B942]/15 border border-[#F5B942]/40 flex items-center justify-center text-[#F5B942]">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-base sm:text-lg text-white">
                {isHindi ? 'उपलब्धियां एवं बैज' : 'Achievements & Badges'}
              </h3>
              <p className="text-[11px] text-gray-400">
                {isHindi
                  ? 'ऐतिहासिक चुनौतियों में महारत हासिल करके बैज अनलॉक करें'
                  : 'Unlock badges by mastering historical challenges'}
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#F5B942] px-2.5 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/20">
            {achievements.filter((a) => a.unlocked).length} / {achievements.length} {isHindi ? 'अनलॉक' : 'Unlocked'}
          </span>
        </div>

        {/* Badge Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-1 gap-2.5">
          {achievements.map((rawItem) => {
            const item = getTranslatedAchievement(rawItem, isHindi);
            const IconComponent = iconMap[item.icon] || Award;
            const isUnlocked = item.unlocked;

            return (
              <div
                key={item.badgeId || item.id}
                className={`flex items-center gap-3.5 p-3 rounded-xl border transition-all duration-200 ${
                  isUnlocked
                    ? 'bg-gradient-to-r from-[#071827] to-[#050D18] border-[#F5B942]/50 shadow-[0_0_15px_rgba(245,185,66,0.15)] group'
                    : 'bg-[#050D18]/60 border-white/5 opacity-60'
                }`}
              >
                {/* Badge Icon Container */}
                <div
                  className={`relative w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-transform ${
                    isUnlocked
                      ? 'bg-[#050D18] border-[#F5B942] text-[#F5B942] shadow-[0_0_12px_rgba(245,185,66,0.3)] group-hover:scale-105'
                      : 'bg-black/40 border-gray-700 text-gray-500'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  {!isUnlocked && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-gray-800 border border-gray-600 flex items-center justify-center text-gray-400">
                      <Lock className="w-2.5 h-2.5" />
                    </div>
                  )}
                </div>

                {/* Badge Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4
                      className={`text-xs sm:text-sm font-bold truncate ${
                        isUnlocked ? 'text-white' : 'text-gray-400'
                      }`}
                    >
                      {item.title}
                    </h4>
                    {isUnlocked && (
                      <span className="text-[10px] text-emerald-400 flex items-center gap-0.5 font-semibold shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        {isHindi ? 'अर्जित' : 'Earned'}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#9CA3AF] mt-0.5 leading-tight line-clamp-1">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer link to Achievements */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
        <span>{isHindi ? 'विरासत सम्मान' : 'Heritage honors'}</span>
        <Link
          to="/achievements"
          className="text-[#F5B942] hover:underline flex items-center gap-1 font-semibold"
        >
          <span>{isHindi ? 'सभी उपलब्धियां देखें' : 'View all achievements'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default AchievementSection;

