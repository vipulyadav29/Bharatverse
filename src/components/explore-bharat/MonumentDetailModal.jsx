import React, { useState } from 'react';
import {
  X,
  Heart,
  MapPin,
  CheckCircle2,
  Calendar,
  Sparkles,
  Building2,
  BookOpen,
  Award,
  Star,
  Clock,
  Ticket,
  Compass,
  Train,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedMonument } from '../../utils/dynamicTranslations';
import {
  getMonumentDisplayImage,
  getCategoryArchitecturalFallback,
  isPortraitImage,
} from '../../utils/historicalImageMap';

const MonumentDetailModal = ({
  monument: rawMonument,
  isOpen,
  onClose,
  isFavourite,
  isVisited,
  onToggleFavourite,
  onMarkVisited,
  nearby = [],
  onSelectMonument,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [markingVisit, setMarkingVisit] = useState(false);
  const { isHindi } = useLanguage();

  if (!isOpen || !rawMonument) return null;

  const monument = getTranslatedMonument(rawMonument, isHindi);

  const primaryImage = getMonumentDisplayImage(monument);
  const validImages = [primaryImage];
  if (Array.isArray(monument.images)) {
    monument.images.forEach((img) => {
      if (
        img &&
        typeof img === 'string' &&
        !isPortraitImage(img) &&
        !img.includes('clean.png') &&
        img !== primaryImage &&
        !validImages.includes(img)
      ) {
        validImages.push(img);
      }
    });
  }
  const images = validImages;

  const currentImage = images[activeImageIndex] || images[0];

  const handleVisit = async () => {
    if (isVisited) return;
    setMarkingVisit(true);
    try {
      await onMarkVisited(rawMonument._id || rawMonument.slug);
    } finally {
      setMarkingVisit(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1040px] max-h-[85vh] h-full sm:h-auto bg-[#061522] border border-[#F5B942]/40 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. FIXED MODAL HEADER */}
        <div className="px-5 sm:px-7 py-3.5 sm:py-4 bg-[#050D18]/98 border-b border-white/10 flex items-center justify-between gap-3 shrink-0 z-20">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
              <h2 className="text-lg sm:text-2xl font-bold font-serif text-white tracking-wide truncate">
                {monument.name}
              </h2>
              <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full text-xs font-mono text-[#F5B942] shrink-0">
                <Star className="w-3.5 h-3.5 fill-[#F5B942]" />
                <span className="font-bold">{monument.rating || 4.8}</span>
                <span className="text-[10px] text-gray-400">({monument.reviewCount?.toLocaleString() || 1200})</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-gray-400">
              <span className="flex items-center gap-1 text-gray-300">
                <MapPin className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
                <span>{monument.city}, {monument.state}</span>
              </span>
              {monument.coordinates && (
                <span className="text-[11px] text-gray-500 font-mono hidden sm:inline">
                  {monument.coordinates.lat.toFixed(4)}° N, {monument.coordinates.lng.toFixed(4)}° E
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavourite(rawMonument)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                isFavourite
                  ? 'bg-rose-500 text-white border-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.5)]'
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border-white/10'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavourite ? 'fill-white' : ''}`} />
              <span className="hidden min-[480px]:inline">
                {isFavourite ? (isHindi ? 'सहेजा गया' : 'Saved') : (isHindi ? 'सहेजें' : 'Save')}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-400 hover:text-white transition-colors cursor-pointer"
              aria-label={isHindi ? "संवाद बंद करें" : "Close dialog"}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2. SCROLLABLE CENTRAL CONTENT */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 text-left">
          {/* Section 1: Hero Image & Category Badges */}
          <div className="relative h-60 sm:h-80 w-full rounded-2xl overflow-hidden bg-black/60 shadow-inner shrink-0 border border-white/10">
            <img
              src={currentImage}
              alt={monument.name}
              className="w-full h-full object-cover object-center filter brightness-95 transition-all duration-300"
              onError={(e) => {
                e.currentTarget.src = getRelevantFallback(monument.category);
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061522] via-transparent to-black/20" />

            <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F5B942] text-[#050D18] shadow">
                {monument.category || (isHindi ? 'ऐतिहासिक धरोहर' : 'Historical Monument')}
              </span>
              {monument.historicalPeriod && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#050D18]/85 backdrop-blur-md text-amber-200 border border-white/15 flex items-center gap-1.5 shadow">
                  <Calendar className="w-3.5 h-3.5 text-[#F5B942]" />
                  <span>{monument.historicalPeriod}</span>
                </span>
              )}
              {monument.unescoStatus && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-600/90 text-white border border-purple-400/40 flex items-center gap-1.5 shadow">
                  <Award className="w-3.5 h-3.5" />
                  <span>{isHindi ? 'यूनेस्को विश्व धरोहर स्थल' : 'UNESCO World Heritage Site'}</span>
                </span>
              )}
            </div>
          </div>

          {/* Section 2: Interactive Image Gallery Strip */}
          {images.length > 1 && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
                <span>{isHindi ? `स्मारक चित्र दीर्घा (${images.length} दृश्य)` : `Monument Gallery (${images.length} views)`}</span>
              </div>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImageIndex(i)}
                    className={`relative w-20 sm:w-24 h-14 sm:h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImageIndex === i
                        ? 'border-[#F5B942] scale-105 shadow-md shadow-[#F5B942]/20'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${monument.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = getRelevantFallback(monument.category);
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Section 3: Historical Description & Overview */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <h3 className="text-xs uppercase tracking-wider text-[#F5B942] font-bold flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>{isHindi ? 'ऐतिहासिक विवरण एवं अवलोकन' : 'Historical Description & Overview'}</span>
            </h3>
            <p className="text-gray-200 leading-relaxed text-xs sm:text-sm">
              {monument.description || (isHindi ? 'भारत की समृद्ध स्थापत्य और सांस्कृतिक विरासत का शाश्वत प्रतीक।' : 'An enduring testament to the rich architectural and cultural legacy of Bharat.')}
            </p>
          </div>

          {/* Section 4: Architecture & Construction Details */}
          {(monument.architecture || monument.constructionDetails) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {monument.architecture && (
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wide">
                    <Building2 className="w-4 h-4 text-[#F5B942]" />
                    <span>{isHindi ? 'स्थापत्य शैली एवं डिज़ाइन' : 'Architectural Style & Design'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {monument.architecture}
                  </p>
                </div>
              )}

              {monument.constructionDetails && (
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wide">
                    <Calendar className="w-4 h-4 text-[#F5B942]" />
                    <span>{isHindi ? 'निर्माण काल एवं इतिहास' : 'Construction & Era Details'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {monument.constructionDetails}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Section 5: Cultural & Civilizational Significance */}
          {monument.culturalSignificance && (
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#F5B942]/10 via-[#F5B942]/5 to-transparent border-l-4 border-[#F5B942] space-y-1.5">
              <div className="text-xs font-bold text-[#F5B942] uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4" />
                <span>{isHindi ? 'सांस्कृतिक एवं सभ्यतागत महत्व' : 'Cultural & Civilizational Significance'}</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {monument.culturalSignificance}
              </p>
            </div>
          )}

          {/* Section 6: Fascinating Historical Facts */}
          {monument.interestingFacts && monument.interestingFacts.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs uppercase tracking-wider text-[#F5B942] font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>{isHindi ? 'रोचक ऐतिहासिक तथ्य' : 'Fascinating Historical Facts'}</span>
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {monument.interestingFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs sm:text-sm text-gray-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F5B942] shrink-0 mt-0.5" />
                    <span>{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 7: Visitor Information & Travel Guide */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
            <h3 className="text-xs uppercase tracking-wider text-[#F5B942] font-bold flex items-center gap-2">
              <Compass className="w-4 h-4" />
              <span>{isHindi ? 'पर्यटक सूचना एवं यात्रा मार्गदर्शिका' : 'Visitor Information & Travel Guide'}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="flex items-center gap-1.5 text-gray-400 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#F5B942]" />
                  <span>{isHindi ? 'दर्शन समय' : 'Timings'}</span>
                </div>
                <div className="text-white font-medium">
                  {isHindi ? 'सूर्योदय से सूर्यास्त (प्रातः ०६:०० – सायं ०६:००)' : 'Sunrise to Sunset (06:00 AM – 06:00 PM)'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="flex items-center gap-1.5 text-gray-400 font-semibold">
                  <Ticket className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{isHindi ? 'प्रवेश शुल्क' : 'Entry Fee'}</span>
                </div>
                <div className="text-white font-medium">
                  {isHindi ? '₹५० (भारतीय नागरिक) • ₹६०० (विदेशी पर्यटक)' : '₹50 (Indians) • ₹600 (Foreigners)'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="flex items-center gap-1.5 text-gray-400 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span>{isHindi ? 'उपयुक्त मौसम' : 'Best Season'}</span>
                </div>
                <div className="text-white font-medium">
                  {isHindi ? 'अक्टूबर से मार्च (सुखद मौसम)' : 'October to March (Pleasant climate)'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="flex items-center gap-1.5 text-gray-400 font-semibold">
                  <Train className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isHindi ? 'आवागमन' : 'Connectivity'}</span>
                </div>
                <div className="text-white font-medium">
                  {isHindi ? `${monument.city} हवाई अड्डा / रेलवे स्टेशन के समीप` : `Near ${monument.city} Airport / Rail Junction`}
                </div>
              </div>
            </div>
          </div>

          {/* Section 8: Nearby Heritage Landmarks */}
          {nearby && nearby.length > 0 && (
            <div className="space-y-3 pt-1">
              <h3 className="text-xs uppercase tracking-wider text-[#F5B942] font-bold flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>
                  {isHindi ? `${monument.state} के अन्य प्रमुख ऐतिहासिक स्थल` : `Nearby Monuments in ${monument.state}`}
                </span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {nearby.map((rawNb) => {
                  const nb = getTranslatedMonument(rawNb, isHindi);
                  const nbThumb =
                    nb.images && nb.images.length > 0 ? nb.images[0] : getRelevantFallback(nb.category);
                  return (
                    <div
                      key={nb._id || nb.slug}
                      onClick={() => onSelectMonument(rawNb)}
                      className="group p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#F5B942]/40 transition-all cursor-pointer text-left"
                    >
                      <div className="h-20 w-full rounded-lg overflow-hidden mb-2 bg-black/40">
                        <img
                          src={nbThumb}
                          alt={nb.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.src = getRelevantFallback(nb.category);
                          }}
                        />
                      </div>
                      <h4 className="text-xs font-bold text-white group-hover:text-[#F5B942] truncate">
                        {nb.name}
                      </h4>
                      <p className="text-[10px] text-gray-400 truncate">{nb.city}, {nb.state}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 3. FIXED MODAL FOOTER */}
        <div className="px-5 sm:px-7 py-3.5 bg-[#050D18]/98 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 z-20">
          <div className="flex items-center gap-2 text-xs text-left w-full sm:w-auto">
            {isVisited ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{isHindi ? 'आपकी व्यक्तिगत अन्वेषण यात्रा में दर्ज (+५० XP)' : 'Recorded to your personal exploration journey (+50 XP)'}</span>
              </span>
            ) : (
              <span className="text-gray-400">
                {isHindi ? 'अपनी यात्रा में दर्ज करने और XP अर्जित करने के लिए स्मारक को देखा गया चिह्नित करें' : 'Mark this monument as visited to update your exploration record'}
              </span>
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
              onClick={handleVisit}
              disabled={isVisited || markingVisit}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                isVisited
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                  : 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] hover:shadow-[0_0_20px_rgba(245,185,66,0.4)]'
              }`}
            >
              {markingVisit ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isHindi ? 'दर्ज हो रहा है...' : 'Recording...'}</span>
                </>
              ) : isVisited ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isHindi ? 'स्मारक देखा गया' : 'Monument Visited'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{isHindi ? 'देखा गया चिह्नित करें (+५० XP)' : 'Mark as Visited (+50 XP)'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonumentDetailModal;
