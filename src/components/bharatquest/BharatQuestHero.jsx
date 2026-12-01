import React from 'react';
import { Shield, Crown, Flag } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const BharatQuestHero = () => {
  const { isHindi } = useLanguage();

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#F5B942]/30 shadow-[0_12px_40px_rgba(5,13,24,0.7)] bg-gradient-to-r from-[#050D18] via-[#091a2e] to-[#050D18] text-left">
      {/* Background Heritage & Temple Fort Imagery */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-luminosity transform scale-105 pointer-events-none"
        style={{
          backgroundImage: `url('/assets/card-bharatquest-clean.png')`,
        }}
      />
      {/* Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050D18] via-[#050D18]/85 to-[#071827]/75 pointer-events-none" />

      {/* Golden Ambient Glows */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#F5B942]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#E9A52D]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 min-h-[250px]">
        {/* Left Side: Helmet/Warrior Emblem, Title, Subtitle */}
        <div className="max-w-2xl space-y-3">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-semibold tracking-wider uppercase">
            <Shield className="w-3.5 h-3.5 text-[#F5B942]" />
            <span>{isHindi ? 'भारतवर्स ऐतिहासिक अभियान मंच • पृष्ठ ०६' : 'BharatVerse Historical Quest Platform • Page 06'}</span>
          </div>

          {/* Heading + Warrior Helmet Icon */}
          <div className="flex items-center gap-3.5 pt-1">
            <div className="p-3 sm:p-3.5 rounded-2xl bg-gradient-to-br from-[#F5B942]/25 to-[#E9A52D]/10 border border-[#F5B942]/40 shadow-[0_4px_20px_rgba(245,185,66,0.25)] shrink-0">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-[#F5B942]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2a9 9 0 0 0-9 9c0 4.97 4.03 9 9 9s9-4.03 9-9a9 9 0 0 0-9-9z" fill="rgba(245,185,66,0.15)" />
                <path d="M12 2v20" />
                <path d="M4.93 4.93l4.24 4.24" />
                <path d="M19.07 4.93l-4.24 4.24" />
                <path d="M2 12h20" />
                <path d="M12 7a5 5 0 0 1 5 5v5a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-5a5 5 0 0 1 5-5z" fill="#F5B942" stroke="#050D18" strokeWidth="1" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight flex items-center gap-2.5">
                {isHindi ? 'भारत-अभियान (BharatQuest)' : 'BharatQuest'}
              </h1>
              <p className="text-[#F5B942] text-xs sm:text-sm font-semibold tracking-wide uppercase mt-0.5 flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-[#F5B942]" />
                {isHindi ? 'संवादात्मक ऐतिहासिक अभियान एवं सभ्यतागत चुनौतियाँ' : 'Interactive Civilizational Missions & Epic Challenges'}
              </p>
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
            {isHindi
              ? "भारत के गौरवशाली इतिहास की युगांतरकारी यात्राओं पर निकलें। पहेलियाँ सुलझाएँ, निर्णय लें और सच्चे अन्वेषक बनें।"
              : "Embark on epic journeys through India's history. Solve quests, face challenges and become a true Bharat Explorer."}
          </p>
        </div>

        {/* Right Side: Heritage Card */}
        <div className="w-full lg:w-auto lg:min-w-[240px] p-5 rounded-2xl bg-[#071827]/85 backdrop-blur-md border border-[#F5B942]/30 shadow-lg relative shrink-0 text-center lg:text-right">
          <div className="flex items-center justify-end gap-1.5 text-xs text-[#F5B942] font-semibold mb-1">
            <Flag className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="uppercase tracking-widest text-[10px]">{isHindi ? 'शाश्वत धरोहर' : 'Timeless Heritage'}</span>
          </div>
          <p className="font-script text-2xl sm:text-3xl text-[#F5B942] leading-snug drop-shadow-md">
            {isHindi ? (
              <>अतीत की खोजें,<br />भविष्य का मार्ग</>
            ) : (
              <>Quests from<br />the Past<br />Lessons for<br />the Future</>
            )}
          </p>
          <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
            <span className="text-[#F5B942] font-mono">{isHindi ? 'धर्म • शौर्य' : 'Dharma • Shaurya'}</span>
            <span className="italic font-serif">BharatVerse</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BharatQuestHero;
