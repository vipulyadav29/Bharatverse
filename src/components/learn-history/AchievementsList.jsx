import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Trophy,
  Landmark,
  Shield,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ICON_MAP = {
  BookOpen,
  Compass,
  Trophy,
  Landmark,
  Shield,
  Award,
};

const BADGE_HINDI = {
  'history-beginner': {
    title: 'इतिहास प्रारंभकर्ता',
    description: 'अपने पहले इतिहास विषयों का अध्ययन पूर्ण करें।',
    category: 'इतिहास',
  },
  'timeline-explorer': {
    title: 'समयरेखा अन्वेषक',
    description: '३ या अधिक ऐतिहासिक कालखंडों का अन्वेषण करें।',
    category: 'इतिहास',
  },
  'quiz-master': {
    title: 'प्रश्नोत्तरी शिरोमणि',
    description: 'इतिहास प्रश्नोत्तरी में १०० अंक प्राप्त करें।',
    category: 'प्रश्नोत्तरी',
  },
  'culture-seeker': {
    title: 'संस्कृति खोजी',
    description: 'भारतीय कला, सांस्कृतिक परंपराओं और स्थापत्य का अन्वेषण करें।',
    category: 'संस्कृति',
  },
};

const AchievementsList = ({ achievements = [] }) => {
  const { isHindi } = useLanguage();
  const targetBadges = ['history-beginner', 'timeline-explorer', 'quiz-master', 'culture-seeker'];

  const displayAchievements = achievements.filter((a) => targetBadges.includes(a.badgeId));

  const cardsToRender =
    displayAchievements.length > 0
      ? displayAchievements
      : [
          {
            badgeId: 'history-beginner',
            title: 'History Beginner',
            description: 'Complete your first history topics.',
            category: 'History',
            icon: 'BookOpen',
            unlocked: false,
          },
          {
            badgeId: 'timeline-explorer',
            title: 'Timeline Explorer',
            description: 'Explore 3 or more historical periods.',
            category: 'History',
            icon: 'Compass',
            unlocked: false,
          },
          {
            badgeId: 'quiz-master',
            title: 'Quiz Master',
            description: 'Score 100 points in history quizzes.',
            category: 'Quizzes',
            icon: 'Trophy',
            unlocked: false,
          },
          {
            badgeId: 'culture-seeker',
            title: 'Culture Seeker',
            description: 'Explore Indian art, cultural traditions and architecture.',
            category: 'Culture',
            icon: 'Landmark',
            unlocked: false,
          },
        ];

  return (
    <div id="achievements-section" className="space-y-4 text-left">
      <div className="flex items-center justify-between pb-1 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#F5B942] font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHindi ? 'सम्मान एवं ऐतिहासिक पदक' : 'Honors & Milestones'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif tracking-tight">
            {isHindi ? 'ऐतिहासिक उपलब्धियाँ' : 'Historical Achievements'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            {isHindi
              ? 'विषयों का अध्ययन करके, समयरेखा का अन्वेषण करके और प्रश्नोत्तरी में अंक अर्जित करके प्राचीन पदक प्राप्त करें।'
              : 'Earn ancient laurels and badges by mastering topics, exploring timelines, and acing quizzes.'}
          </p>
        </div>

        <div className="text-xs font-bold text-[#F5B942] font-mono px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30">
          {cardsToRender.filter((c) => c.unlocked).length} / {cardsToRender.length} {isHindi ? 'अनलॉक' : 'Unlocked'}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {cardsToRender.map((badge) => {
          const IconComponent = ICON_MAP[badge.icon] || Award;
          const isUnlocked = badge.unlocked;
          const hiInfo = BADGE_HINDI[badge.badgeId];
          const displayTitle = isHindi && hiInfo ? hiInfo.title : badge.title;
          const displayDesc = isHindi && hiInfo ? hiInfo.description : badge.description;
          const displayCat = isHindi && hiInfo ? hiInfo.category : badge.category;

          return (
            <div
              key={badge.badgeId}
              className={`relative rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                isUnlocked
                  ? 'bg-gradient-to-b from-[#112338] to-[#071322] border-[#F5B942]/60 shadow-[0_8px_24px_rgba(245,185,66,0.18)] hover:-translate-y-1'
                  : 'bg-[#071322]/60 border-white/5 opacity-70 hover:opacity-90'
              }`}
            >
              {isUnlocked && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#F5B942]/15 rounded-full blur-xl pointer-events-none" />
              )}

              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow-[0_0_16px_rgba(245,185,66,0.5)]'
                        : 'bg-white/5 text-gray-400 border border-white/10'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      {isHindi ? 'अनलॉक' : 'Unlocked'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400 text-[10px] font-medium">
                      <Lock className="w-3 h-3" />
                      {isHindi ? 'लॉक' : 'Locked'}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold text-white font-serif tracking-tight">
                  {displayTitle}
                </h4>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                  {displayDesc}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-400">
                <span className="uppercase tracking-wider font-semibold text-[10px] text-[#F5B942]">
                  {displayCat}
                </span>
                {isUnlocked && badge.unlockedAt && (
                  <span className="text-[10px] text-gray-400 font-mono">
                    {new Date(badge.unlockedAt).toLocaleDateString(isHindi ? 'hi-IN' : 'en-IN')}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementsList;
