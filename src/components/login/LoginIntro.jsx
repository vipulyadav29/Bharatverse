import React from 'react';
import { BookOpen, Compass, Trophy } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const LoginIntro = () => {
  const { isHindi } = useLanguage();

  const introFeatures = [
    {
      icon: BookOpen,
      title: isHindi ? 'इतिहास जानें' : 'Learn History',
      desc: isHindi
        ? 'हमारी महान सभ्यता की प्रेरक गाथाओं और कालखंडों को जानें।'
        : 'Discover the stories of our great civilization.',
    },
    {
      icon: Compass,
      title: isHindi ? 'भारत का अन्वेषण करें' : 'Explore Bharat',
      desc: isHindi
        ? 'प्राचीन स्मारकों, नगरों और समृद्ध सांस्कृतिक स्थलों का अन्वेषण करें।'
        : 'Explore monuments, cities and cultural sites.',
    },
    {
      icon: Trophy,
      title: isHindi ? 'अपनी प्रगति ट्रैक करें' : 'Track Your Progress',
      desc: isHindi
        ? 'अभियान पूरे करें, बैज अर्जित करें और सच्चे भारत अन्वेषक बनें।'
        : 'Complete quests, earn badges and become a true Bharat Explorer.',
    },
  ];

  return (
    <div className="flex flex-col justify-between h-full text-left space-y-6 sm:space-y-8 select-none">
      {/* Top Section: Headings & Intro */}
      <div className="space-y-4">
        {/* Welcome Back to */}
        <div>
          <h2 className="font-serif-title font-bold text-xl sm:text-2xl md:text-3xl text-white tracking-wide leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            {isHindi ? 'पुनः स्वागत है' : 'Welcome Back to'}
          </h2>
          {/* BharatVerse */}
          <h1 className="font-serif-title font-black text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight leading-[1.05] mt-1 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            <span className="text-white">Bharat</span>
            <span className="text-[#F5B942] ml-0.5 drop-shadow-[0_2px_15px_rgba(245,185,66,0.5)]">
              Verse
            </span>
          </h1>
        </div>

        {/* Description */}
        <p className="text-[#D1D5DB] text-xs sm:text-sm md:text-base leading-relaxed max-w-md font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
          {isHindi
            ? 'भारत के गौरवशाली इतिहास, संस्कृति और अमर विरासत के माध्यम से अपनी यात्रा जारी रखें।'
            : 'Continue your journey through the glorious history, culture and heritage of India.'}
        </p>

        {/* 3 Outlined Feature Items */}
        <div className="space-y-3.5 pt-2">
          {introFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="flex items-start gap-3.5 p-3 rounded-xl bg-[#050D18]/60 hover:bg-[#050D18]/80 border border-[#F5B942]/25 hover:border-[#F5B942]/60 transition-all duration-200 backdrop-blur-sm group"
              >
                {/* Outlined square container */}
                <div className="w-10 h-10 rounded-lg shrink-0 border border-[#F5B942]/60 bg-[#071827]/80 flex items-center justify-center shadow-[0_0_10px_rgba(245,185,66,0.2)] group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5 text-[#F5B942]" />
                </div>
                <div className="flex flex-col">
                  <h4 className="text-sm font-bold text-white group-hover:text-[#F5B942] transition-colors leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#D1D5DB] leading-relaxed mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Section: Decorative Heritage Books */}
      <div className="pt-2 relative rounded-2xl overflow-hidden group">
        <div className="relative rounded-xl overflow-hidden border border-[#F5B942]/30 shadow-2xl">
          <img
            src="/assets/login-books.png"
            alt={isHindi ? "विरासत ग्रंथ - हमारा इतिहास, हमारी संस्कृति, हमारी पहचान" : "Heritage Stacked Books - Our History, Our Culture, Our Identity"}
            className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-102"
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050D18]/80 via-transparent to-transparent pointer-events-none" />
          {/* Caption / Overlay */}
          <div className="absolute bottom-2 inset-x-3 flex items-center justify-between text-[11px] text-[#F5B942] font-serif-title font-semibold tracking-wider drop-shadow-md">
            <span>{isHindi ? 'हमारा इतिहास' : 'Our History'}</span>
            <span>•</span>
            <span>{isHindi ? 'हमारी संस्कृति' : 'Our Culture'}</span>
            <span>•</span>
            <span>{isHindi ? 'हमारी पहचान' : 'Our Identity'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginIntro;
