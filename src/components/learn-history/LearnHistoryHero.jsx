import React from 'react';
import { BookOpen, Sparkles, Compass, Shield, Award, Scroll, Bookmark, Quote } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const LearnHistoryHero = ({ activeCategory, onSelectCategory }) => {
  const { isHindi } = useLanguage();

  const CATEGORIES = [
    { id: 'all', label: isHindi ? 'सभी कालखंड' : 'All Periods', icon: Compass },
    { id: 'timelines', label: isHindi ? 'समय-सीमाएँ' : 'Timelines', icon: Scroll },
    { id: 'stories', label: isHindi ? 'ऐतिहासिक कथाएँ' : 'Stories', icon: Bookmark },
    { id: 'quizzes', label: isHindi ? 'प्रश्नोत्तरी' : 'Quizzes', icon: Sparkles },
    { id: 'personalities', label: isHindi ? 'महान व्यक्तित्व' : 'Great Personalities', icon: Shield },
    { id: 'achievements', label: isHindi ? 'उपलब्धियाँ' : 'Achievements', icon: Award },
  ];

  return (
    <section className="space-y-4 text-left">
      {/* Cinematic Historical Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-[#F5B942]/30 shadow-[0_8px_32px_rgba(5,13,24,0.6)] bg-gradient-to-r from-[#050D18] via-[#0b1b2d] to-[#050D18]">
        {/* Background Library & Temple Imagery */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity transform scale-105 pointer-events-none"
          style={{
            backgroundImage: `url('/assets/hero-temple-bg.png')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050D18] via-[#050D18]/80 to-[#071827]/70 pointer-events-none" />

        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#F5B942]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#E9A52D]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 min-h-[260px]">
          {/* Left: Open-Book Icon, Heading & Subtitle */}
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-semibold tracking-wider uppercase">
              <BookOpen className="w-3.5 h-3.5 text-[#F5B942]" />
              <span>{isHindi ? 'भारतवर्स अकादमिक पोर्टल • पृष्ठ ०४' : 'BharatVerse Academic Portal • Page 04'}</span>
            </div>

            <div className="flex items-center gap-3.5 pt-1">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-[#F5B942]/20 to-[#E9A52D]/10 border border-[#F5B942]/40 shadow-inner shrink-0">
                <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-[#F5B942]" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
                  {isHindi ? 'इतिहास सीखें' : 'Learn History'}
                </h1>
                <p className="text-[#F5B942] text-xs sm:text-sm font-semibold tracking-wide uppercase mt-0.5">
                  {isHindi ? '५,०००+ वर्षों का प्राचीन ज्ञान एवं सभ्यता का गौरव' : '5,000+ Years of Ancient Wisdom & Civilizational Triumph'}
                </p>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
              {isHindi ? "भारत की समृद्ध ऐतिहासिक धरोहर पर संवादात्मक समय-सीमाएँ, कथाएँ, प्रश्नोत्तरी और चुनौतियाँ।" : "Interactive timelines, stories, quizzes and challenges on India's rich heritage."}
            </p>
          </div>

          {/* Right: Heritage Quotation Card */}
          <div className="w-full lg:max-w-md p-5 rounded-2xl bg-[#071827]/85 backdrop-blur-md border border-[#F5B942]/30 shadow-lg relative shrink-0">
            <Quote className="w-6 h-6 text-[#F5B942]/40 absolute top-3 right-3" />
            <p className="text-xs sm:text-sm text-gray-200 italic font-serif leading-relaxed pr-6">
              {isHindi
                ? '"भारत मानव जाति का पालना, मानव वाणी की जन्मभूमि, इतिहास की जननी, दंतकथाओं की दादी और परंपराओं की परदादी है।"'
                : '"India is the cradle of the human race, the birthplace of human speech, the mother of history, the grandmother of legend, and the great grandmother of tradition."'}
            </p>
            <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-[#F5B942] font-semibold tracking-wide">— {isHindi ? 'मार्क ट्वेन' : 'Mark Twain'}</span>
              <span className="text-[11px] text-gray-400 font-mono">{isHindi ? 'साहित्यिक धरोहर' : 'Literary Heritage'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Buttons Below Hero */}
      <div className="pt-1">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow-[0_4px_16px_rgba(245,185,66,0.35)] font-bold scale-[1.02]'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#050D18]' : 'text-[#F5B942]'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LearnHistoryHero;
