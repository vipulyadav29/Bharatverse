import React from 'react';
import { Landmark, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ExploreBharatHero = ({ activeCategory, onSelectCategory }) => {
  const { isHindi } = useLanguage();

  const CATEGORIES = [
    { id: 'All Monuments', label: isHindi ? 'सभी स्मारक' : 'All Monuments' },
    { id: 'Forts', label: isHindi ? 'किले एवं दुर्ग' : 'Forts' },
    { id: 'Temples', label: isHindi ? 'मंदिर' : 'Temples' },
    { id: 'Palaces', label: isHindi ? 'राजमहल' : 'Palaces' },
    { id: 'Tombs', label: isHindi ? 'मक़बरे' : 'Tombs' },
    { id: 'Caves', label: isHindi ? 'गुफाएँ' : 'Caves' },
    { id: 'UNESCO Sites', label: isHindi ? 'यूनेस्को धरोहरें' : 'UNESCO Sites' },
  ];

  return (
    <section className="space-y-4 text-left">
      {/* Wide Cinematic Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-[#F5B942]/30 shadow-[0_8px_32px_rgba(5,13,24,0.6)] bg-gradient-to-r from-[#050D18] via-[#091a2c] to-[#050D18]">
        {/* Background Fort, Temple, Mountain and Sunset Imagery */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-luminosity transform scale-105 pointer-events-none"
          style={{
            backgroundImage: `url('/assets/hero-temple-bg.png')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050D18] via-[#050D18]/80 to-[#071827]/70 pointer-events-none" />

        {/* Golden Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#F5B942]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#E9A52D]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 min-h-[250px]">
          {/* Left: Monument Icon, Heading & Subtitle */}
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-semibold tracking-wider uppercase">
              <Landmark className="w-3.5 h-3.5 text-[#F5B942]" />
              <span>{isHindi ? 'भारतवर्स धरोहर अन्वेषक • पृष्ठ ०५' : 'BharatVerse Heritage Explorer • Page 05'}</span>
            </div>

            <div className="flex items-center gap-3.5 pt-1">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-[#F5B942]/20 to-[#E9A52D]/10 border border-[#F5B942]/40 shadow-inner shrink-0">
                <Landmark className="w-8 h-8 sm:w-10 sm:h-10 text-[#F5B942]" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
                  {isHindi ? 'ऐतिहासिक स्मारक' : 'Monuments'}
                </h1>
                <p className="text-[#F5B942] text-xs sm:text-sm font-semibold tracking-wide uppercase mt-0.5">
                  {isHindi ? 'प्राचीन एवं मध्यकालीन भारत के स्थापत्य चमत्कार' : 'Architectural Splendors of Ancient & Medieval Bharat'}
                </p>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
              {isHindi ? "भारत के शाश्वत स्मारकों का अन्वेषण करें, जहाँ प्रत्येक शिला एक ऐतिहासिक गाथा सुनाती है।" : "Explore India's timeless monuments, each with a story to tell."}
            </p>
          </div>

          {/* Right: Heritage Quote */}
          <div className="w-full lg:max-w-xs p-5 rounded-2xl bg-[#071827]/85 backdrop-blur-md border border-[#F5B942]/30 shadow-lg shrink-0 text-right">
            <div className="text-[11px] text-[#F5B942] font-mono uppercase tracking-wider mb-1">
              {isHindi ? 'स्थापत्य विरासत' : 'Architectural Legacy'}
            </div>
            <p className="text-xs text-gray-200 italic font-serif leading-relaxed">
              {isHindi ? '"भारतीय मंदिर और दुर्ग केवल पत्थर नहीं, बल्कि जीवंत आध्यात्मिक चेतना के प्रतीक हैं।"' : '"The architecture of India reflects millennia of spiritual contemplation, engineering precision, and cultural mastery."'}
            </p>
          </div>
        </div>
      </div>

      {/* Category Pills Strip */}
      <div className="pt-1">
        <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow-[0_4px_16px_rgba(245,185,66,0.35)] font-bold scale-[1.02]'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExploreBharatHero;
