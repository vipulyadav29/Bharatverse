import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedPeriod } from '../../utils/dynamicTranslations';

const HistoryTimeline = ({ periods = [], exploredPeriods = [], onExplorePeriod }) => {
  const scrollContainerRef = useRef(null);
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const handlePeriodClick = (period) => {
    const slug = period.slug || period.periodId || 'indus-valley-civilization';
    if (onExplorePeriod && period.periodId) {
      onExplorePeriod(period.periodId).catch(() => {});
    }
    navigate(`/history/${slug}`);
  };

  return (
    <section id="timelines-section" className="space-y-4 text-left">
      {/* Section Header with Left / Right Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-1 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#F5B942] font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHindi ? 'कालक्रमानुसार ऐतिहासिक यात्रा' : 'Chronological Heritage Odyssey'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif tracking-tight">
            {isHindi ? 'भारतीय इतिहास की समयरेखा' : 'Indian History Timeline'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            {isHindi
              ? 'सिंधु घाटी सभ्यता से लेकर आधुनिक भारत तक ५,०००+ वर्षों के १० युगांतरकारी कालखंड। संपूर्ण ऐतिहासिक विवरण देखने हेतु किसी भी युग पर क्लिक करें।'
              : 'Explore 10 foundational epochs spanning 5,000+ years of civilization from the Indus Valley to Modern Bharat. Click any epoch to explore its complete historical dossier.'}
          </p>
        </div>

        {/* Scroll Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={scrollLeft}
            aria-label={isHindi ? "समयरेखा बाएँ स्क्रॉल करें" : "Scroll timeline left"}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-[#F5B942] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={scrollRight}
            aria-label={isHindi ? "समयरेखा दाएँ स्क्रॉल करें" : "Scroll timeline right"}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-[#F5B942] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Timeline with 10 Circular Historical Image Nodes and Gold Connector */}
      <div className="relative rounded-2xl bg-gradient-to-r from-[#071827]/70 via-[#0a1f33]/60 to-[#071827]/70 border border-white/10 p-5 sm:p-6 overflow-hidden">
        {/* Continuous Gold Connector Line running behind circle centers */}
        <div className="absolute top-[4.25rem] sm:top-[4.75rem] left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-[#F5B942]/60 to-transparent pointer-events-none hidden md:block" />

        <div
          ref={scrollContainerRef}
          className="relative flex items-start gap-6 sm:gap-8 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-[#F5B942]/30 scrollbar-track-transparent scroll-smooth z-10"
        >
          {periods.map((rawPeriod, index) => {
            const period = getTranslatedPeriod(rawPeriod, isHindi);
            const isExplored = exploredPeriods.includes(period.periodId);
            return (
              <div
                key={period.periodId || index}
                onClick={() => handlePeriodClick(period)}
                className="group flex flex-col items-center flex-none w-[150px] sm:w-[170px] text-center cursor-pointer transition-all duration-300"
              >
                {/* Epoch Marker Pill */}
                <div className="mb-2 px-2 py-0.5 rounded-full bg-[#050D18] border border-[#F5B942]/40 text-[#F5B942] text-[10px] font-bold font-mono tracking-wider shadow">
                  {(index + 1).toString().padStart(2, '0')}
                </div>

                {/* Circular Historical Image Node */}
                <div className="relative mb-3">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#F5B942]/60 group-hover:border-[#F5B942] p-1 bg-[#050D18] shadow-[0_0_16px_rgba(245,185,66,0.25)] group-hover:shadow-[0_0_24px_rgba(245,185,66,0.6)] group-hover:scale-105 transition-all duration-300">
                    <img
                      src={period.image}
                      alt={period.title}
                      className="w-full h-full object-cover rounded-full filter brightness-95 group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/card-learn-history.png';
                      }}
                    />
                  </div>

                  {/* Explored Checkmark Badge */}
                  {isExplored && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#050D18] text-white flex items-center justify-center shadow">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                {/* Period Name */}
                <h3 className="text-xs sm:text-sm font-bold text-white font-serif group-hover:text-[#F5B942] transition-colors leading-snug line-clamp-2 px-1">
                  {period.title}
                </h3>

                {/* Date Range Pill */}
                <span className="mt-1.5 inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F5B942]/15 text-[#F5B942] border border-[#F5B942]/30">
                  {period.dateRange}
                </span>

                {/* Details Callout */}
                <span className="text-[10px] text-gray-400 group-hover:text-[#F5B942] mt-1 underline-offset-2 group-hover:underline">
                  {isHindi ? 'पूरा इतिहास देखें →' : 'Explore Full History →'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HistoryTimeline;
