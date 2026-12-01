import React from 'react';
import { Target, ArrowRight, Zap, Trophy, Flame, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedAchievement } from '../../utils/dynamicTranslations';

const getCtaForCategory = (category, isHindi) => {
  switch (category) {
    case 'Learning':
      return { path: '/learn-history', label: isHindi ? 'अध्ययन जारी रखें' : 'Continue Learning' };
    case 'Exploration':
      return { path: '/explore-bharat', label: isHindi ? 'स्मारकों का अन्वेषण करें' : 'Explore Monuments' };
    case 'Quests':
      return { path: '/bharatquest', label: isHindi ? 'अभियान प्रारंभ करें' : 'Embark on Quest' };
    case 'Games':
      return { path: '/bharat-games', label: isHindi ? 'प्राचीन खेल खेलें' : 'Play Ancient Games' };
    case 'Civilization':
      return { path: '/culturecraft', label: isHindi ? 'सभ्यता का प्रबंधन करें' : 'Manage Civilization' };
    default:
      return { path: '/dashboard', label: isHindi ? 'डैशबोर्ड देखें' : 'View Dashboard' };
  }
};

const NextMilestone = ({ milestone }) => {
  const { isHindi } = useLanguage();

  if (!milestone) {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/40 p-5 shadow-lg backdrop-blur-md h-full flex flex-col justify-center items-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-yellow-400 mb-3 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
          <Trophy className="w-8 h-8" />
        </div>
        <h3 className="font-bold text-white text-base mb-1">
          {isHindi ? 'भारत के सच्चे महानायक!' : 'True Legend of Bharat!'}
        </h3>
        <p className="text-xs text-slate-300 max-w-xs">
          {isHindi
            ? 'आपने इस क्षेत्र में उपलब्ध प्रत्येक उपलब्धि को अनलॉक कर लिया है। एक महान इतिहासकार के रूप में गर्व करें!'
            : 'You have unlocked every available achievement in the realm. Stand proud as a Master Historian!'}
        </p>
      </div>
    );
  }

  const translatedMilestone = getTranslatedAchievement(milestone, isHindi);
  const { name, description, category, points = 50, progress = 0, target = 1, percentage = 0 } = translatedMilestone;
  const cta = getCtaForCategory(milestone.category, isHindi);
  const remaining = Math.max(0, target - progress);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900 to-amber-950/20 border border-amber-500/30 p-5 shadow-lg backdrop-blur-md h-full flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">
                {isHindi ? 'अगला मील का पत्थर' : 'Next Milestone'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {isHindi ? 'आपकी पहुँच में निकटतम बैज' : 'Your closest badge within reach'}
              </p>
            </div>
          </div>
          <span className="text-xs font-black text-amber-400">
            {percentage}% {isHindi ? 'पूर्ण' : 'Complete'}
          </span>
        </div>

        {/* Milestone Card Content */}
        <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 mb-3">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h4 className="font-bold text-sm text-white">{name}</h4>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-yellow-300 text-[10px] font-bold border border-amber-500/30 flex-shrink-0">
              +{points} {isHindi ? 'अंक' : 'PTS'}
            </span>
          </div>

          <p className="text-xs text-slate-300 mb-3 leading-relaxed">
            {description}
          </p>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>{isHindi ? 'प्रगति' : 'Progress'}</span>
              <span className="font-semibold text-slate-200">
                {isHindi
                  ? `${target} में से ${progress} (${remaining} शेष)`
                  : `${progress} of ${target} (${remaining} remaining)`}
              </span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-700"
                style={{ width: `${Math.max(6, Math.min(100, percentage))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="mt-2 pt-3 border-t border-slate-800/80">
        <Link
          to={cta.path}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 transition-all"
        >
          <span>{cta.label}</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </Link>
      </div>
    </div>
  );
};

export default NextMilestone;
