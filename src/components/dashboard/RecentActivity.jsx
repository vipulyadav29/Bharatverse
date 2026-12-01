import React from 'react';
import { 
  Activity as ActivityIcon, 
  CheckCircle, 
  Trophy, 
  Calendar, 
  Clock, 
  BookOpen, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const iconMap = {
  CheckCircle,
  Trophy,
  Calendar,
  BookOpen,
  ActivityIcon,
};

const RecentActivity = ({ activities = [] }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#071827]/90 backdrop-blur-xl border border-white/10 shadow-lg flex flex-col justify-between select-none text-left h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-[#F5B942]">
              <ActivityIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-base sm:text-lg text-white">
                {isHindi ? 'हालिया गतिविधियां' : 'Recent Activities'}
              </h3>
              <p className="text-[11px] text-gray-400">
                {isHindi ? 'आपकी लाइव ऐतिहासिक उपलब्धियां और अध्ययन इतिहास' : 'Your live historical milestones and learning history'}
              </p>
            </div>
          </div>
          <span className="text-[11px] text-gray-400 font-semibold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#F5B942]" />
            {isHindi ? 'लाइव फ़ीड' : 'Live Feed'}
          </span>
        </div>

        {/* Activity Items */}
        <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
          {activities.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#050D18]/50 border border-white/5 text-center flex flex-col items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-[#F5B942]/60 animate-pulse" />
              <p className="text-xs font-semibold text-gray-300">
                {isHindi ? 'अभी कोई गतिविधि दर्ज नहीं है!' : 'No recorded activities yet!'}
              </p>
              <p className="text-[11px] text-gray-400 max-w-xs leading-relaxed">
                {isHindi
                  ? 'अपनी उपलब्धियों को यहाँ दर्ज देखने के लिए अपना पहला इतिहास पाठ पूरा करें या प्रश्नोत्तरी लें।'
                  : 'Complete your first history lesson or take a quiz to see your milestones recorded here.'}
              </p>
            </div>
          ) : (
            activities.map((act) => {
              const IconComp = iconMap[act.icon] || CheckCircle;

              return (
                <div
                  key={act.id}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#050D18]/70 border border-white/5 hover:border-[#F5B942]/30 transition-all duration-200 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#071827] border border-[#F5B942]/30 flex items-center justify-center text-[#F5B942] shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <IconComp className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs font-bold text-white group-hover:text-[#F5B942] transition-colors truncate">
                        {act.title}
                      </h4>
                      <span className="text-[10px] text-gray-400 shrink-0 font-medium">
                        {act.timeAgo}
                      </span>
                    </div>
                    {act.description && (
                      <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-1">
                        {act.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Footer link */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
        <span>{isHindi ? 'नवीनतम डेटाबेस रिकॉर्ड प्रदर्शित' : 'Showing latest database logs'}</span>
        <Link
          to="/learn-history"
          className="text-[#F5B942] hover:underline flex items-center gap-1 font-semibold"
        >
          <span>{isHindi ? 'ऐतिहासिक समयरेखा देखें' : 'Explore Historical Timeline'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default RecentActivity;

