import React from 'react';
import { Trophy, Sparkles, Award, Star, Crown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const AchievementHero = ({ totalUnlocked = 0, totalBadges = 24, totalPoints = 0 }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-r from-amber-950/60 via-slate-900/95 to-amber-900/40 border border-amber-500/30 p-5 sm:p-7 md:p-8 lg:p-9 shadow-2xl backdrop-blur-xl mb-6">
      {/* Indian Heritage Temple Background Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity pointer-events-none"
        style={{ backgroundImage: `url('/assets/hero-temple-bg.png')` }}
      />

      {/* Background Radial Glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Two-Column Responsive Layout */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
        {/* Left Column: Heading, Badge, Description & Quote */}
        <div className="flex-1 text-center lg:text-left min-w-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3.5 shadow-sm">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>{isHindi ? 'विरासत गौरव कक्ष' : 'Hall of Heritage Glory'}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 tracking-tight leading-tight">
            {isHindi ? 'उपलब्धियां एवं सम्मान' : 'Achievements & Milestones'}
          </h1>

          <p className="mt-2.5 text-slate-300 text-xs sm:text-sm lg:text-base max-w-2xl leading-relaxed">
            {isHindi
              ? 'भारत के गौरवशाली इतिहास की अपनी यात्रा का उत्सव मनाएं। बैज अनलॉक करें, प्राचीन रणनीतियों में महारत हासिल करें, कालजयी स्मारकों का अन्वेषण करें और भारतवर्ष के सम्मानित इतिहासकार बनें।'
              : 'Celebrate your journey through India\'s glorious history. Unlock badges, master ancient strategies, explore timeless monuments, and rise as a legendary Chronicler of Bharat.'}
          </p>

          <blockquote className="mt-3.5 pl-3.5 border-l-2 border-amber-500/50 italic text-xs sm:text-sm text-amber-200/80 max-w-xl">
            {isHindi
              ? '"अपने अतीत का ज्ञान हमारे भविष्य की आधारशिला है। उजागर हुआ प्रत्येक कदम भारत की विरासत को जीवंत बनाता है।"'
              : '"Knowledge of our past is the foundation of our future. Every step uncovered brings Bharat\'s legacy alive."'}
          </blockquote>
        </div>

        {/* Right Column: Golden Trophy Illustration & Completion Counter */}
        <div className="relative flex-shrink-0 flex flex-col items-center">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center">
            {/* Animated Pulsing Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-amber-500/30 animate-pulse" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-amber-600/30 via-yellow-500/20 to-transparent blur-md" />

            {/* Central Trophy Icon Container */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950 border border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.3)] flex items-center justify-center group transform hover:scale-105 transition-all duration-300">
              <Trophy className="w-14 h-14 sm:w-16 sm:h-16 text-yellow-400 drop-shadow-[0_4px_14px_rgba(245,158,11,0.6)] animate-bounce duration-1000" />
              <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-yellow-300 animate-spin duration-3000" />
              <Star className="absolute -bottom-1.5 -left-1.5 w-4.5 h-4.5 text-amber-400 fill-amber-400" />
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 shadow-lg text-xs">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-300">
              <strong className="text-amber-400 font-bold">{totalUnlocked}</strong> {isHindi ? `में से ${totalBadges} बैज अनलॉक` : `of ${totalBadges} Badges Unlocked`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementHero;
