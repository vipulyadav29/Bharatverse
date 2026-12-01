import React, { useState } from 'react';
import { Heart, MapPin, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedMonument } from '../../utils/dynamicTranslations';
import {
  getMonumentDisplayImage,
  getCategoryArchitecturalFallback,
} from '../../utils/historicalImageMap';

// Re-export for compatibility with other components
export const getRelevantFallback = getCategoryArchitecturalFallback;

const MonumentCard = ({
  monument: rawMonument,
  isFavourite,
  isVisited,
  onToggleFavourite,
  onSelectMonument,
  viewMode = 'grid',
}) => {
  const { isHindi } = useLanguage();
  const monument = getTranslatedMonument(rawMonument, isHindi);
  const [heartAnimating, setHeartAnimating] = useState(false);

  const handleHeartClick = (e) => {
    e.stopPropagation();
    setHeartAnimating(true);
    setTimeout(() => setHeartAnimating(false), 300);
    onToggleFavourite(monument);
  };

  const imageSrc = getMonumentDisplayImage(monument);

  // --- LIST VIEW MODE ---
  if (viewMode === 'list') {
    return (
      <div
        onClick={() => onSelectMonument(monument)}
        className="group relative w-full rounded-2xl bg-[#061522] border border-white/10 hover:border-[#F5B942]/60 p-4 transition-all duration-300 hover:shadow-[0_12px_32px_rgba(245,185,66,0.18)] flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 cursor-pointer text-left overflow-hidden"
      >
        {/* List Image */}
        <div className="relative h-48 sm:h-40 w-full sm:w-60 rounded-xl overflow-hidden shrink-0 bg-[#050D18]">
          <img
            src={imageSrc}
            alt={monument.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95"
            onError={(e) => {
              e.currentTarget.src = getRelevantFallback(monument.category);
            }}
          />
          <button
            type="button"
            onClick={handleHeartClick}
            aria-label={isFavourite ? (isHindi ? 'पसंदीदा से हटाएं' : 'Remove from favourites') : (isHindi ? 'पसंदीदा में जोड़ें' : 'Save to favourites')}
            className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all z-10 cursor-pointer ${
              isFavourite
                ? 'bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.6)]'
                : 'bg-black/60 text-white hover:text-rose-400'
            } ${heartAnimating ? 'scale-125' : ''}`}
          >
            <Heart className={`w-4 h-4 ${isFavourite ? 'fill-white' : ''}`} />
          </button>

          {/* Category Pill on Image */}
          <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#050D18]/85 backdrop-blur-md border border-[#F5B942]/30 text-[#F5B942] text-[10px] font-bold">
            {monument.category || (isHindi ? 'ऐतिहासिक धरोहर' : 'Monument')}
          </div>
        </div>

        {/* List Content */}
        <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {monument.historicalPeriod && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/5 text-amber-200 border border-white/10">
                  {monument.historicalPeriod}
                </span>
              )}
              {isVisited && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {isHindi ? 'देखा गया' : 'Visited'}
                </span>
              )}
            </div>

            <h3 className="text-base sm:text-lg font-bold text-white font-serif group-hover:text-[#F5B942] transition-colors line-clamp-1 leading-snug">
              {monument.name}
            </h3>

            <div className="flex items-center gap-1.5 text-xs text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
              <span className="truncate">{monument.city}, {monument.state}</span>
            </div>

            <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
              {monument.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/10">
            <div className="flex items-center gap-1.5 text-xs">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
              <span className="font-bold text-white font-mono">{monument.rating || 4.8}</span>
              <span className="text-[11px] text-gray-400">({monument.reviewCount?.toLocaleString() || 1200} {isHindi ? 'समीक्षाएँ' : 'reviews'})</span>
            </div>

            <button
              type="button"
              onClick={() => onSelectMonument(monument)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] text-xs font-bold hover:shadow-[0_0_14px_rgba(245,185,66,0.4)] transition-all cursor-pointer shrink-0"
            >
              <span>{isHindi ? 'अन्वेषण करें' : 'Explore'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- GRID VIEW MODE ---
  return (
    <div
      onClick={() => onSelectMonument(monument)}
      className="group relative w-full h-full min-h-[440px] rounded-2xl bg-[#061522] border border-white/10 hover:border-[#F5B942]/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(245,185,66,0.18)] flex flex-col justify-between cursor-pointer overflow-hidden text-left"
    >
      {/* Top Half: Image & Badges */}
      <div>
        <div className="relative h-48 sm:h-52 w-full rounded-xl overflow-hidden mb-3.5 bg-[#050D18] shrink-0 border border-white/5">
          <img
            src={imageSrc}
            alt={monument.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95"
            onError={(e) => {
              e.currentTarget.src = getRelevantFallback(monument.category);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061522] via-transparent to-black/30 pointer-events-none" />

          {/* Top-Right: Favourite Heart Button */}
          <button
            type="button"
            onClick={handleHeartClick}
            aria-label={isFavourite ? (isHindi ? 'पसंदीदा से हटाएं' : 'Remove from favourites') : (isHindi ? 'पसंदीदा में जोड़ें' : 'Save to favourites')}
            className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all z-10 cursor-pointer ${
              isFavourite
                ? 'bg-rose-500 text-white shadow-[0_0_14px_rgba(244,63,94,0.6)]'
                : 'bg-black/60 text-white hover:text-rose-400'
            } ${heartAnimating ? 'scale-125' : ''}`}
          >
            <Heart className={`w-4 h-4 ${isFavourite ? 'fill-white' : ''}`} />
          </button>

          {/* Top-Left: Category Pill */}
          <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#050D18]/90 backdrop-blur-md border border-[#F5B942]/30 text-[#F5B942] text-[10px] font-bold tracking-wide">
            {monument.category || (isHindi ? 'ऐतिहासिक धरोहर' : 'Monument')}
          </div>

          {/* Bottom-Left: Visited Badge */}
          {isVisited && (
            <div className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-bold flex items-center gap-1 shadow">
              <CheckCircle2 className="w-3 h-3" />
              <span>{isHindi ? 'देखा गया' : 'Visited'}</span>
            </div>
          )}

          {/* Bottom-Right: Historical Period Pill */}
          {monument.historicalPeriod && (
            <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-amber-200 text-[10px] font-semibold border border-white/10">
              {monument.historicalPeriod}
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-bold text-white font-serif group-hover:text-[#F5B942] transition-colors leading-snug line-clamp-2 min-h-[2.85rem] flex items-center">
          {monument.name}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-gray-300 mt-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
          <span className="truncate">{monument.city}, {monument.state}</span>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-300 mt-2 line-clamp-2 leading-relaxed">
          {monument.description}
        </p>
      </div>

      {/* Pinned Card Footer */}
      <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1 text-xs">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
          <span className="font-bold text-white font-mono">{monument.rating || 4.8}</span>
          <span className="text-[10px] text-gray-400">({monument.reviewCount?.toLocaleString() || 1200})</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectMonument(monument)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] text-xs font-bold hover:shadow-[0_0_14px_rgba(245,185,66,0.4)] transition-all cursor-pointer shadow-sm group-hover:translate-x-0.5 shrink-0"
        >
          <span>{isHindi ? 'अन्वेषण करें' : 'Explore'}</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default MonumentCard;
