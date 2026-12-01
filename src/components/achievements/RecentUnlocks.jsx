import React from 'react';
import {
  Trophy,
  Sparkles,
  Clock,
  CheckCircle2,
  BookOpen,
  MapPin,
  Gamepad2,
  Landmark,
  Star,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedAchievement } from '../../utils/dynamicTranslations';

const ICON_MAP = {
  BookOpen,
  MapPin,
  Trophy,
  Gamepad2,
  Landmark,
  Star,
  Compass,
};

const formatDate = (dateStr, isHindi) => {
  if (!dateStr) return isHindi ? 'हाल ही में' : 'Recently';
  const d = new Date(dateStr);
  return d.toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const RecentUnlocks = ({ recentUnlocks = [] }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 shadow-lg backdrop-blur-md h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">
                {isHindi ? 'नवीनतम सम्मान' : 'Recent Honors'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {isHindi ? 'आपकी तिजोरी में जोड़े गए हालिया बैज' : 'Latest badges added to your vault'}
              </p>
            </div>
          </div>
          <span className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
            {recentUnlocks.length} {isHindi ? 'हालिया' : 'Recent'}
          </span>
        </div>

        {recentUnlocks.length > 0 ? (
          <div className="space-y-3">
            {recentUnlocks.map((rawItem) => {
              const item = getTranslatedAchievement(rawItem, isHindi);
              const IconComp = ICON_MAP[item.icon] || Trophy;
              return (
                <div
                  key={item.badgeId || item._id}
                  className="p-3 rounded-xl bg-slate-800/50 border border-slate-800 hover:border-amber-500/30 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0 text-yellow-400 shadow-sm">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-xs text-white group-hover:text-amber-300 transition-colors truncate">
                        {item.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 truncate max-w-[160px]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end flex-shrink-0">
                    <span className="text-[11px] font-bold text-yellow-300">
                      +{item.pointsEarned || item.points || 50} {isHindi ? 'अंक' : 'pts'}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />
                      {formatDate(item.unlockedAt, isHindi)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center">
            <Trophy className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <p className="text-xs text-slate-300 font-semibold mb-1">
              {isHindi ? 'अभी कोई बैज अनलॉक नहीं हुआ' : 'No Badges Unlocked Yet'}
            </p>
            <p className="text-[11px] text-slate-400 max-w-[220px] mx-auto mb-4">
              {isHindi
                ? 'अपना पहला बैज अनलॉक करने के लिए पाठ पूरे करें, विरासत स्मारकों का अन्वेषण करें, या प्राचीन खेल खेलें!'
                : 'Complete lessons, explore heritage monuments, or win ancient games to unlock your first badge!'}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80">
        <Link
          to="/learn-history"
          className="w-full py-2 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
        >
          <span>{isHindi ? 'इतिहास पाठ देखें' : 'Explore History Lessons'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default RecentUnlocks;
