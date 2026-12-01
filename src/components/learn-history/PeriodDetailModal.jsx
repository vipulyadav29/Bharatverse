import React, { useState } from 'react';
import { X, CheckCircle2, Crown, MapPin, Sparkles, Calendar, BookOpen, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedPeriod } from '../../utils/dynamicTranslations';

const PeriodDetailModal = ({ period: rawPeriod, isOpen, onClose, isExplored, onExplore }) => {
  const [loading, setLoading] = useState(false);
  const { isHindi } = useLanguage();

  if (!isOpen || !rawPeriod) return null;

  const period = getTranslatedPeriod(rawPeriod, isHindi);

  const handleExploreClick = async () => {
    if (isExplored) return;
    setLoading(true);
    try {
      await onExplore(period.periodId);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-[95%] sm:w-[92%] md:w-[90%] lg:max-w-[890px] max-h-[85vh] h-full sm:h-auto bg-[#071322]/98 backdrop-blur-xl border border-[#F5B942]/40 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative h-44 sm:h-48 md:h-[200px] w-full overflow-hidden bg-black/60 shrink-0 border-b border-white/10">
          <img
            src={period.image}
            alt={period.title}
            className="w-full h-full object-cover object-center filter brightness-95"
            onError={(e) => {
              e.currentTarget.src = '/assets/card-learn-history-clean.png';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071322] via-[#071322]/40 to-transparent pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-1.5 sm:p-2 rounded-full bg-[#050D18]/80 hover:bg-[#050D18] text-gray-300 hover:text-white border border-white/15 transition-all z-20 cursor-pointer shadow-md"
            aria-label={isHindi ? 'संवाद बंद करें' : 'Close dialog'}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Date Badge */}
          <div className="absolute top-3.5 left-4 sm:left-6 z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#050D18]/85 backdrop-blur-md text-amber-200 border border-white/15 shadow-sm">
              <Calendar className="w-3.5 h-3.5 text-[#F5B942]" />
              {period.dateRange}
            </span>
          </div>

          {/* Title inside header */}
          <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 right-4 sm:right-6">
            <h2 className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px] font-bold text-white font-serif tracking-tight drop-shadow-md leading-tight">
              {period.title}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 md:p-7 overflow-y-auto space-y-6 text-gray-200 flex-1">
          {/* Overview Section */}
          <div className="space-y-2">
            <h3 className="text-lg sm:text-[20px] font-bold text-white font-serif flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#F5B942]" />
              <span>{isHindi ? 'ऐतिहासिक कालखंड का विवरण' : 'Historical Epoch Overview'}</span>
            </h3>
            <p className="text-gray-200 text-[15px] sm:text-base leading-[1.7]">
              {period.fullDescription || period.shortDescription || period.description}
            </p>
          </div>

          {/* Rulers and Capital Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {period.capital && (
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5B942] uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{isHindi ? 'साम्राज्य की राजधानी एवं प्रमुख केंद्र' : 'Imperial Capital & Centers'}</span>
                </div>
                <p className="text-sm font-semibold text-white">{period.capital}</p>
              </div>
            )}

            {period.majorRulers && period.majorRulers.length > 0 && (
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5B942] uppercase tracking-wider">
                  <Crown className="w-3.5 h-3.5" />
                  <span>{isHindi ? 'प्रमुख सार्वभौम शासक' : 'Prominent Sovereign Rulers'}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-300">
                  {period.majorRulers.join(', ')}
                </p>
              </div>
            )}
          </div>

          {/* Key Achievements & Highlights */}
          {period.keyHighlights && period.keyHighlights.length > 0 && (
            <div className="pt-2 border-t border-white/10 space-y-3">
              <h3 className="text-lg sm:text-[20px] font-bold text-white font-serif flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F5B942]" />
                <span>{isHindi ? 'युगांतरकारी उपलब्धियाँ एवं नवाचार' : 'Pivotal Achievements & Innovations'}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {period.keyHighlights.map((hl, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-gray-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F5B942] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Fixed Footer */}
        <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-t border-white/10 bg-[#050D18]/98 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 z-20">
          <div className="flex items-center gap-2 text-xs text-gray-400 w-full sm:w-auto">
            {isExplored ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                {isHindi ? 'कालखंड का अन्वेषण दर्ज (+25 XP)' : 'Epoch Explored & Recorded (+25 XP)'}
              </span>
            ) : (
              <span>{isHindi ? 'इस युग को अपनी अध्ययन समयरेखा में जोड़ने हेतु अन्वेषण अंकित करें' : 'Mark as explored to add this era to your student timeline'}</span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isHindi ? 'बंद करें' : 'Close'}
            </button>
            <button
              type="button"
              onClick={handleExploreClick}
              disabled={isExplored || loading}
              className={`w-full sm:w-auto px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                isExplored
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                  : 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] hover:shadow-[0_0_20px_rgba(245,185,66,0.4)]'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isHindi ? 'दर्ज किया जा रहा है...' : 'Recording...'}</span>
                </>
              ) : isExplored ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isHindi ? 'युग का अन्वेषण पूर्ण' : 'Era Explored'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{isHindi ? 'अन्वेषण अंकित करें (+25 XP)' : 'Mark as Explored (+25 XP)'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeriodDetailModal;