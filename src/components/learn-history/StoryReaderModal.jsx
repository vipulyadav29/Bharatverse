import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Calendar,
  User,
  Lightbulb,
  Compass,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedStory } from '../../utils/dynamicTranslations';

const StoryReaderModal = ({
  stories = [],
  currentIndex = 0,
  isOpen,
  onClose,
  completedStories = [],
  onCompleteStory,
  onNavigateStory,
}) => {
  const [loading, setLoading] = useState(false);
  const { isHindi } = useLanguage();

  if (!isOpen || !stories || stories.length === 0) return null;

  const rawStory = stories[currentIndex] || stories[0];
  const currentStory = getTranslatedStory(rawStory, isHindi);
  const isCompleted = completedStories.includes(currentStory.storyId);

  const handleComplete = async () => {
    if (isCompleted) return;
    setLoading(true);
    try {
      await onCompleteStory(currentStory.storyId);
    } finally {
      setLoading(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      onNavigateStory(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      onNavigateStory(currentIndex + 1);
    }
  };

  const coverImageSrc =
    currentStory.coverImage ||
    currentStory.image ||
    '/assets/card-learn-history-clean.png';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-[95%] sm:w-[92%] md:w-[90%] lg:max-w-[890px] max-h-[85vh] h-full sm:h-auto bg-[#071322]/98 backdrop-blur-xl border border-[#F5B942]/40 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ========================================================
            A. STORY HEADER: Historical Image, Badges, Title, Close
            ======================================================== */}
        <div className="relative shrink-0 w-full overflow-hidden bg-black/60 border-b border-white/10">
          {/* Dedicated Image Container with Consistent 180-210px Height */}
          <div className="relative h-44 sm:h-48 md:h-[200px] w-full overflow-hidden">
            <img
              src={coverImageSrc}
              alt={currentStory.title}
              className="w-full h-full object-cover object-center filter brightness-95 transition-all duration-500"
              onError={(e) => {
                e.currentTarget.src = '/assets/card-learn-history-clean.png';
              }}
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#071322] via-[#071322]/40 to-transparent pointer-events-none" />

            {/* Close Button in Top Right */}
            <button
              onClick={onClose}
              className="absolute top-3.5 right-3.5 p-1.5 sm:p-2 rounded-full bg-[#050D18]/80 hover:bg-[#050D18] text-gray-300 hover:text-white border border-white/15 transition-all z-20 cursor-pointer shadow-lg"
              aria-label={isHindi ? "संवाद बंद करें" : "Close story dialog"}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Badges: Category & Reading Duration */}
            <div className="absolute top-3.5 left-4 sm:left-6 flex flex-wrap items-center gap-2 z-10">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F5B942] text-[#050D18] shadow-sm">
                {currentStory.category || (isHindi ? 'ऐतिहासिक गाथा' : 'Historical Chronicle')}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#050D18]/80 backdrop-blur-md text-amber-200 border border-white/15 flex items-center gap-1 shadow-sm">
                <Clock className="w-3 h-3 text-[#F5B942]" />
                <span>{currentStory.readDuration || (isHindi ? '५ मिनट अध्ययन' : '5 min read')}</span>
              </span>
            </div>

            {/* Story Title */}
            <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 right-4 sm:right-6">
              <h2 className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px] font-bold text-white font-serif tracking-tight drop-shadow-md leading-tight">
                {currentStory.title}
              </h2>
            </div>
          </div>
        </div>

        {/* ========================================================
            B. SCROLLABLE STORY CONTENT
            ======================================================== */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 md:p-7 space-y-6 text-left">
          {/* 1. Historical Introduction */}
          {(currentStory.description || currentStory.summary) && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#F5B942]/10 via-[#F5B942]/5 to-transparent border-l-4 border-[#F5B942]">
              <div className="text-xs uppercase tracking-wider text-[#F5B942] font-bold flex items-center gap-1.5 mb-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>{isHindi ? 'ऐतिहासिक अवलोकन' : 'Historical Overview'}</span>
              </div>
              <p className="text-[15px] sm:text-base font-serif italic text-amber-100 leading-[1.65]">
                "{currentStory.summary || currentStory.description}"
              </p>
            </div>
          )}

          {/* 2. Main Historical Explanation & Narrative */}
          <div className="space-y-3.5 sm:space-y-4">
            <h3 className="text-lg sm:text-[20px] font-bold text-white font-serif flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#F5B942]" />
              <span>{isHindi ? 'ऐतिहासिक विवरण' : 'Historical Chronicle'}</span>
            </h3>

            {currentStory.fullText && currentStory.fullText.length > 0 ? (
              currentStory.fullText.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-gray-200 text-[15px] sm:text-base leading-[1.7]"
                >
                  {paragraph}
                </p>
              ))
            ) : (
              <p className="text-gray-200 text-[15px] sm:text-base leading-[1.7]">
                {currentStory.summary || currentStory.description}
              </p>
            )}
          </div>

          {/* 3. Important Chronological Milestones */}
          {currentStory.timelineEvents && currentStory.timelineEvents.length > 0 && (
            <div className="pt-2 border-t border-white/10 space-y-3">
              <h3 className="text-lg sm:text-[20px] font-bold text-white font-serif flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#F5B942]" />
                <span>{isHindi ? 'प्रमुख कालक्रम एवं ऐतिहासिक पड़ाव' : 'Key Chronological Milestones'}</span>
              </h3>
              <div className="space-y-2">
                {currentStory.timelineEvents.map((ev, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm"
                  >
                    <span className="px-2.5 py-0.5 rounded-md bg-[#F5B942]/20 text-[#F5B942] font-bold shrink-0 font-mono text-xs">
                      {ev.year}
                    </span>
                    <span className="text-gray-300 leading-relaxed">{ev.event}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Major Historical Personalities */}
          {currentStory.importantPersonalities && currentStory.importantPersonalities.length > 0 && (
            <div className="pt-2 border-t border-white/10 space-y-3">
              <h3 className="text-lg sm:text-[20px] font-bold text-white font-serif flex items-center gap-2">
                <User className="w-4 h-4 text-[#F5B942]" />
                <span>{isHindi ? 'प्रमुख ऐतिहासिक व्यक्तित्व' : 'Major Historical Personalities'}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentStory.importantPersonalities.map((p, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1 text-left"
                  >
                    <div className="text-white font-bold text-sm sm:text-[15px] flex items-center justify-between">
                      <span>{p.name}</span>
                      <span className="text-[11px] text-[#F5B942] uppercase tracking-wider font-semibold">
                        {p.role}
                      </span>
                    </div>
                    {p.bio && (
                      <p className="text-xs text-gray-300 leading-relaxed pt-0.5">
                        {p.bio}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Cultural & Civilizational Impact */}
          <div className="pt-2 border-t border-white/10 space-y-3">
            <h3 className="text-lg sm:text-[20px] font-bold text-white font-serif flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F5B942]" />
              <span>{isHindi ? 'सांस्कृतिक एवं सभ्यतागत प्रभाव' : 'Cultural & Civilizational Impact'}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5B942]">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{isHindi ? 'बौद्धिक एवं वैज्ञानिक योगदान' : 'Intellectual Innovations'}</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {isHindi
                    ? 'अग्रणी वैज्ञानिक ग्रंथ, गणितीय सिद्धांत और नालंदा जैसे प्राचीन संस्थान जिन्होंने विश्वभर के विद्वानों को शिक्षित किया।'
                    : 'Pioneering scientific treatises, mathematical treatises, and monumental institutions like Nalanda that educated scholars worldwide.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5B942]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>{isHindi ? 'वैश्विक धरोहर विरासत' : 'Global Heritage Legacy'}</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {isHindi
                    ? 'सार्वभौमिक नैतिक शिलालेख, शास्त्रीय संस्कृत साहित्य और शैलकृत वास्तुकला जो आज भी आधुनिक विश्व को प्रेरित करती है।'
                    : 'Universal ethical edicts, classical Sanskrit poetry, and rock-cut architectural marvels that endure into modernity.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            C. FIXED FOOTER (Story Nav & Complete with XP)
            ======================================================== */}
        <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-t border-white/10 bg-[#050D18]/98 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 z-20">
          {/* Left: Previous / Next Story Navigation */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer border border-white/5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden min-[400px]:inline">{isHindi ? 'पिछली कथा' : 'Previous Story'}</span>
              <span className="min-[400px]:hidden">{isHindi ? 'पिछली' : 'Prev'}</span>
            </button>
            <span className="text-xs text-gray-400 font-mono px-2">
              {isHindi ? `कथा ${currentIndex + 1} / ${stories.length}` : `Story ${currentIndex + 1} of ${stories.length}`}
            </span>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === stories.length - 1}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer border border-white/5"
            >
              <span className="hidden min-[400px]:inline">{isHindi ? 'अगली कथा' : 'Next Story'}</span>
              <span className="min-[400px]:hidden">{isHindi ? 'अगली' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Mark as Completed Action Button with XP */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end shrink-0">
            <button
              type="button"
              onClick={handleComplete}
              disabled={isCompleted || loading}
              className={`w-full sm:w-auto px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                  : 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] hover:shadow-[0_0_20px_rgba(245,185,66,0.4)]'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isHindi ? 'प्रगति दर्ज की जा रही है...' : 'Recording Progress...'}</span>
                </>
              ) : isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isHindi ? 'कथा पूर्ण हुई' : 'Story Completed'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{isHindi ? 'पूर्ण के रूप में चिह्नित करें (+४० XP)' : 'Mark as Completed (+40 XP)'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryReaderModal;
