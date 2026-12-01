import React from 'react';
import {
  Sparkles,
  MapPin,
  Calendar,
  Layers,
  ChevronDown,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedPeriod } from '../../utils/dynamicTranslations';

const HistoricalHero = ({ period: rawPeriod }) => {
  const { isHindi } = useLanguage();
  const period = getTranslatedPeriod(rawPeriod, isHindi);

  const title = period?.title || (isHindi ? 'सिंधु घाटी सभ्यता' : 'Indus Valley Civilization');
  const alternativeNames = period?.alternativeNames || (isHindi ? 'हड़प्पा सभ्यता • सिंधु-सरस्वती संस्कृति' : 'Harappan Civilization • Sindhu-Saraswati Culture');
  const dateRange = period?.dateRange || (isHindi ? '3300 – 1300 ईसा पूर्व' : '3300 BCE – 1300 BCE');
  const category = period?.category || (isHindi ? 'प्राचीन भारत • कांस्य युगीन नगरीकरण' : 'Ancient India • Bronze Age Urbanism');
  const heroImage = period?.heroImage || period?.image || '/assets/topics/indus-valley-civilization.jpg';
  const regionLocation = period?.capital || period?.region || period?.geography?.regionDescription?.slice(0, 40) || (isHindi ? 'भारतीय उपमहाद्वीप' : 'Indian Subcontinent');
  
  const summary =
    period?.overview?.introduction ||
    period?.shortDescription ||
    (isHindi
      ? 'मिस्र और मेसोपोटामिया के साथ विश्व सभ्यता के तीन सबसे प्रारंभिक पालनों में से एक, जो पकी ईंटों के ग्रिड-नियोजित नगरों, स्वच्छता इंजीनियरिंग और समुद्री व्यापार के लिए विख्यात है।'
      : 'One of the three earliest cradles of world civilization alongside Egypt and Mesopotamia, celebrated for sophisticated brick-built grid cities, pioneering sanitation engineering, and expansive maritime commerce.');

  // Dynamic period stats with fallback
  const stats = (period?.stats && period.stats.length > 0)
    ? period.stats
    : (period?.overview?.highlightsCard && period.overview.highlightsCard.length >= 4)
    ? period.overview.highlightsCard.slice(0, 4).map((h) => ({
        label: h.label,
        value: h.value?.split('(')[0]?.trim() || h.value,
        desc: h.desc || h.label,
      }))
    : [
        { label: isHindi ? 'पुरातात्विक स्थल' : 'Archaeological Sites', value: '1,500+', desc: isHindi ? 'भारतीय उपमहाद्वीप में प्रलेखित' : 'Documented across NW South Asia' },
        { label: isHindi ? 'भौगोलिक विस्तार' : 'Geographic Sphere', value: '1.25M km²', desc: isHindi ? 'विशाल कांस्य युगीन क्षेत्र' : 'Expansive bronze-age territory' },
        { label: isHindi ? 'कालक्रम' : 'Chronology', value: period?.dateRange || '3300–1300 BCE', desc: isHindi ? 'सभ्यतागत युग' : 'Civilizational epoch' },
        { label: isHindi ? 'ऐतिहासिक प्रभाव' : 'Historical Impact', value: isHindi ? 'वैश्विक' : 'Global', desc: isHindi ? 'शाश्वत सभ्यतागत आधार' : 'Enduring civilizational foundation' },
      ];

  const handleScrollToOverview = () => {
    const target = document.getElementById('overview');
    if (target) {
      const navOffset = 108;
      const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-[#050D18] text-white overflow-hidden">
      {/* Hero Archaeological Banner */}
      <div className="relative w-full min-h-[480px] lg:min-h-[540px] flex items-center justify-center overflow-hidden py-12 lg:py-16 px-4 sm:px-6 lg:px-12">
        {/* Background Archaeological Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt={title}
            className="w-full h-full object-cover object-center filter brightness-40 contrast-110 scale-105 transform motion-safe:animate-pulse-slow"
            onError={(e) => {
              e.currentTarget.src = '/assets/topics/indus-valley-civilization.jpg';
            }}
          />
          {/* Radial Gradient & Film Overlay for Cinematic Elegance */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050D18] via-[#050D18]/80 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,185,66,0.08)_0%,transparent_70%)]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Epoch Category Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#050D18]/80 border border-[#F5B942]/40 text-[#F5B942] text-xs font-bold font-mono tracking-widest uppercase mb-4 shadow-lg backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHindi ? 'विस्तृत पुरातात्विक दस्तावेज़' : 'Comprehensive Archaeological Dossier'}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] leading-[1.15] mb-3">
            {title}
          </h1>

          {/* Alternative Historical Designations */}
          {alternativeNames && (
            <p className="text-xs sm:text-sm md:text-base text-[#F5B942]/90 font-serif tracking-wide mb-4 font-medium">
              {alternativeNames}
            </p>
          )}

          {/* Chronology & Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-gray-200">
              <Calendar className="w-3.5 h-3.5 text-[#F5B942]" />
              {dateRange}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-gray-200">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              {category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-gray-200">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              {regionLocation}
            </span>
          </div>

          {/* Historical Summary Paragraph */}
          <p className="max-w-3xl text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed font-sans mb-7 px-2 text-center drop-shadow-sm">
            {summary}
          </p>

          {/* Quick Metrics Bar */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-7">
            {stats.map((st, i) => (
              <div
                key={i}
                className="p-3 sm:p-3.5 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-[#F5B942]/40 transition-all text-center group"
              >
                <div className="text-lg sm:text-2xl md:text-3xl font-bold font-serif text-[#F5B942] group-hover:scale-105 transition-transform truncate">
                  {st.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-white mt-0.5 truncate">
                  {st.label}
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">
                  {st.desc}
                </div>
              </div>
            ))}
          </div>

          {/* Smooth Scroll Prompt Button */}
          <button
            type="button"
            onClick={handleScrollToOverview}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F5B942] to-amber-500 text-[#050D18] font-bold text-xs sm:text-sm shadow-[0_0_24px_rgba(245,185,66,0.4)] hover:shadow-[0_0_32px_rgba(245,185,66,0.7)] transition-all hover:scale-105 cursor-pointer"
          >
            <span>{isHindi ? 'संपूर्ण ऐतिहासिक अभिलेख देखें' : 'Explore Complete Archaeological Record'}</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HistoricalHero;
