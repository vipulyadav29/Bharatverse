import React from 'react';
import { Landmark, Sparkles, BookOpen, Clock, Calendar, HelpCircle, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { CIVILIZATION_TRANSLATIONS } from '../../utils/dynamicTranslations';

const CIVILIZATIONS = [
  'Maurya Empire',
  'Gupta Empire',
  'Indus Valley',
  'Chola Empire',
  'Vedic Civilization',
];

const CultureCraftHero = ({
  activeCiv,
  onSelectCiv,
  currentYear,
  onOpenGuide,
  onAdvanceTimeline,
}) => {
  const { isHindi } = useLanguage();

  const getCivName = (civ) => {
    if (!isHindi) return civ;
    if (CIVILIZATION_TRANSLATIONS[civ]?.name) return CIVILIZATION_TRANSLATIONS[civ].name;
    if (civ === 'Vedic Civilization') return 'वैदिक सभ्यता';
    return civ;
  };
  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#F5B942]/30 shadow-[0_12px_40px_rgba(5,13,24,0.7)] bg-gradient-to-r from-[#050D18] via-[#091a2e] to-[#050D18] text-left">
      {/* Background Heritage & Civilization Citadel Imagery */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity transform scale-105 pointer-events-none"
        style={{
          backgroundImage: `url('/assets/art-culturecraft.png')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050D18] via-[#050D18]/85 to-[#071827]/75 pointer-events-none" />

      {/* Golden Ambient Glows */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#F5B942]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#E9A52D]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 p-6 sm:p-8 space-y-5">
        {/* Top Tagline & Timeline Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-semibold tracking-wider uppercase">
            <Landmark className="w-3.5 h-3.5 text-[#F5B942]" />
            <span>{isHindi ? 'भारतवर्स सभ्यता मंच • संस्कृति निर्माण' : 'BharatVerse Civilization Platform • Page 07'}</span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Current Year Pill */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071829] border border-[#F5B942]/40 text-xs text-[#F5B942] font-mono">
              <Calendar className="w-3.5 h-3.5" />
              <span>{currentYear || (isHindi ? '२६८ ईसा पूर्व' : '268 BCE')}</span>
            </div>

            {/* Timeline Advancement */}
            <button
              type="button"
              onClick={onAdvanceTimeline}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-gray-200 hover:text-white border border-white/15 transition-all flex items-center gap-1 cursor-pointer"
            >
              <Clock className="w-3 h-3 text-cyan-400" />
              <span>{isHindi ? 'युग आगे बढ़ाएं' : 'Advance Era'}</span>
            </button>

            {/* Game Guide Button */}
            <button
              type="button"
              onClick={onOpenGuide}
              className="px-3 py-1 rounded-full bg-[#F5B942]/10 hover:bg-[#F5B942]/20 text-xs font-semibold text-[#F5B942] border border-[#F5B942]/30 transition-all flex items-center gap-1 cursor-pointer"
            >
              <HelpCircle className="w-3 h-3" />
              <span>{isHindi ? 'मार्गदर्शिका' : 'Game Guide'}</span>
            </button>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-gradient-to-br from-[#F5B942]/25 to-[#E9A52D]/10 border border-[#F5B942]/40 shadow shrink-0">
                <Landmark className="w-8 h-8 text-[#F5B942]" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif tracking-tight leading-tight">
                  {isHindi ? 'संस्कृति शिल्प' : 'CultureCraft'}
                </h1>
                <p className="text-[#F5B942] text-xs sm:text-sm font-semibold tracking-wide uppercase mt-0.5">
                  {isHindi ? 'अपनी प्राचीन भारतीय सभ्यता का निर्माण और प्रबंधन करें।' : 'Build and manage your own ancient civilization.'}
                </p>
              </div>
            </div>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-xl pl-1">
              {isHindi
                ? 'भारत के महान साम्राज्यों की रणनीतियों, प्रशासनिक चुनौतियों और वास्तुशिल्प उपलब्धियों का प्रत्यक्ष अनुभव करें।'
                : "Experience the challenges, strategies and achievements of India's great empires."}
            </p>
          </div>

          {/* Right Heritage Quotation */}
          <div className="hidden lg:block p-3.5 rounded-2xl bg-[#071827]/80 backdrop-blur-md border border-white/10 text-right space-y-1">
            <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
              {isHindi ? 'अर्थशास्त्र • आचार्य चाणक्य' : 'Arthashastra • Chanakya'}
            </span>
            <p className="font-script text-xl text-[#F5B942] leading-snug">
              {isHindi ? (
                <>
                  "प्रजासुखे सुखं राज्ञः<br />
                  प्रजानां च हिते हितम्॥"
                </>
              ) : (
                <>
                  "In the happiness of his subjects<br />
                  lies the king's happiness."
                </>
              )}
            </p>
          </div>
        </div>

        {/* 5 Civilization Selection Tabs */}
        <div className="pt-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {CIVILIZATIONS.map((civ) => {
              const isSelected = activeCiv?.toLowerCase() === civ.toLowerCase();
              return (
                <button
                  key={civ}
                  type="button"
                  onClick={() => onSelectCiv(civ)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow-[0_4px_16px_rgba(245,185,66,0.35)] scale-[1.02]'
                      : 'bg-[#071829]/80 text-gray-300 hover:text-white hover:bg-white/10 border border-white/10 hover:border-[#F5B942]/40'
                  }`}
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isSelected ? 'text-[#050D18]' : 'text-[#F5B942]'}`} />
                  <span>{getCivName(civ)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CultureCraftHero;
