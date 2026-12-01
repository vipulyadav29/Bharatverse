import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const RegisterIntro = () => {
  const { isHindi } = useLanguage();

  return (
    <div className="flex flex-col justify-between h-full text-left select-none relative">
      {/* Top Section: Headings & Intro */}
      <div className="space-y-4 pt-2">
        {/* "Be a Part of" */}
        <div>
          <h2 className="font-serif-title font-bold text-xl sm:text-2xl md:text-3xl text-white tracking-wide leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            {isHindi ? 'का हिस्सा बनें' : 'Be a Part of'}
          </h2>
          {/* BharatVerse */}
          <h1 className="font-serif-title font-black text-3xl sm:text-4xl md:text-5xl lg:text-[34px] xl:text-[46px] 2xl:text-[56px] tracking-tight leading-[1.1] mt-1 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] whitespace-nowrap">
            <span className="text-white">Bharat</span>
            <span className="text-[#F5B942] ml-0.5 drop-shadow-[0_2px_15px_rgba(245,185,66,0.5)]">
              Verse
            </span>
          </h1>
        </div>

        {/* Subheading with golden line */}
        <div className="pt-1">
          <p className="text-xs sm:text-sm md:text-base font-bold text-white tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            {isHindi 
              ? 'खोजें • सीखें • अन्वेषण करें • निर्माण करें • खेलें' 
              : 'Discover • Learn • Explore • Create • Play'}
          </p>
          <div className="w-14 h-1 bg-[#F5B942] rounded-full mt-2 shadow-[0_0_10px_#F5B942]" />
        </div>

        {/* Description */}
        <p className="text-[#D1D5DB] text-xs sm:text-sm leading-relaxed max-w-sm font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] pt-1">
          {isHindi 
            ? 'भारत की कालजयी धरोहर और समृद्ध संस्कृति का अन्वेषण करने वाले हज़ारों शिक्षार्थियों से जुड़ें।' 
            : "Join thousands of learners exploring India's timeless heritage."}
        </p>
      </div>

      {/* Bottom Section: Decorative Handwritten Script Typography */}
      <div className="pt-6 sm:pt-8 pb-2">
        <div className="font-script text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] leading-[1.25] text-[#F5B942] drop-shadow-[0_2px_10px_rgba(245,185,66,0.35)] opacity-95 tracking-wide">
          <p>{isHindi ? 'जुड़ें' : 'Join'}</p>
          <p>{isHindi ? 'अन्वेषण करें' : 'Explore'}</p>
          <p>{isHindi ? 'सीखें' : 'Learn'}</p>
          <p>{isHindi ? 'खेलें' : 'Play'}</p>
          <p className="text-white/90 text-lg sm:text-xl mt-1">
            {isHindi ? 'का हिस्सा बनें' : 'Be a Part of'}
          </p>
          <p className="text-[#F5B942] font-bold">BharatVerse</p>
        </div>
      </div>
    </div>
  );
};

export default RegisterIntro;