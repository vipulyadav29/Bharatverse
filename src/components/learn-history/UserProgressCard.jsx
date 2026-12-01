import React from 'react';
import { Flame, Trophy, Compass, Sparkles, BookOpen } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const UserProgressCard = ({ progress }) => {
  const { isHindi } = useLanguage();

  const completedTopicsCount = progress?.historyTopicsCompleted || 0;
  const totalTopics = progress?.totalTopics || 10;
  const completionPercent = progress?.completionPercentage || 0;
  const streak = progress?.learningStreak || 3;
  const exploredPeriodsCount = progress?.exploredPeriods?.length || 0;
  const quizScore = progress?.quizPerformance?.bestScore || 0;

  // SVG circular progress parameters
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.min(100, completionPercent) / 100) * circumference;

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#0a1829] via-[#071322] to-[#050D18] border border-white/10 hover:border-[#F5B942]/40 p-5 shadow-[0_12px_36px_rgba(5,13,24,0.5)] flex flex-col justify-between text-left relative overflow-hidden transition-all duration-300">
      {/* Decorative Golden Ambient Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#F5B942]/10 rounded-full blur-2xl pointer-events-none" />

      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-[#F5B942]/20 to-[#E9A52D]/10 text-[#F5B942] border border-[#F5B942]/30">
              <BookOpen className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white font-serif">
                {isHindi ? 'आपकी प्रगति' : 'Your Progress'}
              </h3>
              <p className="text-[10px] text-gray-400">
                {isHindi ? 'पाठ्यक्रम शिक्षण रिकॉर्ड' : 'Curriculum learning record'}
              </p>
            </div>
          </div>

          {/* Learning Streak Pill */}
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-[11px] font-bold">
            <Flame className="w-3 h-3 text-orange-400 fill-orange-400" />
            <span>{streak} {isHindi ? 'दिन निरंतरता' : 'Days Streak'}</span>
          </div>
        </div>

        {/* Progress Circle & Primary Stats Row */}
        <div className="my-4 p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between gap-4">
          {/* Circular Progress Ring */}
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg className="w-20 h-20 -rotate-90 transform" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r={radius}
                stroke="currentColor"
                strokeWidth="6"
                className="text-[#050D18]"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r={radius}
                stroke="url(#progressGoldGradient)"
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
                fill="transparent"
              />
              <defs>
                <linearGradient id="progressGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5B942" />
                  <stop offset="100%" stopColor="#E9A52D" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm font-extrabold text-white font-mono leading-none">
                {completionPercent}%
              </span>
              <span className="text-[8px] text-gray-400 uppercase font-semibold mt-0.5">
                {isHindi ? 'दक्षता' : 'Mastery'}
              </span>
            </div>
          </div>

          {/* Topics Completed & Info */}
          <div className="flex-1 space-y-1.5 text-left">
            <div className="text-[11px] text-gray-300 font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#F5B942]" />
              <span>{isHindi ? 'पूर्ण किए गए इतिहास विषय' : 'History Topics Completed'}</span>
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-white font-mono leading-none">
              <span className="text-[#F5B942]">{completedTopicsCount}</span>
              <span className="text-gray-400 text-sm font-normal"> / {totalTopics}</span>
            </div>
            <p className="text-[10px] text-gray-400">
              {totalTopics - completedTopicsCount > 0
                ? (isHindi ? `${totalTopics - completedTopicsCount} विषय १००% पूर्ण करने हेतु शेष` : `${totalTopics - completedTopicsCount} topics remaining to reach 100%`)
                : (isHindi ? 'सभी पाठ्यक्रम विषय सफलतापूर्वक पूर्ण!' : 'All curriculum topics completed!')}
            </p>
          </div>
        </div>

        {/* 2-Metric Compact Row */}
        <div className="grid grid-cols-2 gap-2 text-center text-xs">
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
            <div className="flex items-center justify-center gap-1 text-sky-400 text-[10px] font-semibold uppercase">
              <Compass className="w-3 h-3" />
              <span>{isHindi ? 'युग अन्वेषित' : 'Epochs Visited'}</span>
            </div>
            <div className="text-base font-extrabold text-white font-mono mt-0.5">
              {exploredPeriodsCount} <span className="text-[10px] font-normal text-gray-400">/ 10</span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
            <div className="flex items-center justify-center gap-1 text-[#F5B942] text-[10px] font-semibold uppercase">
              <Trophy className="w-3 h-3" />
              <span>{isHindi ? 'सर्वश्रेष्ठ स्कोर' : 'Best Quiz Score'}</span>
            </div>
            <div className="text-base font-extrabold text-white font-mono mt-0.5">
              {quizScore} <span className="text-[10px] font-normal text-gray-400">{isHindi ? 'अंक' : 'pts'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 mt-3 border-t border-white/5 text-[10px] text-gray-400 flex items-center justify-between">
        <span>{isHindi ? 'सत्यापित छात्र रिकॉर्ड' : 'Dynamic authenticated record'}</span>
        <span className="text-[#F5B942] font-semibold">{isHindi ? 'डेटाबेस समन्वित' : 'MongoDB Synced'}</span>
      </div>
    </div>
  );
};

export default UserProgressCard;
