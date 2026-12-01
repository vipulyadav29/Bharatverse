import React from 'react';
import { Trophy, Star, MapPin, ArrowRight, TrendingUp } from 'lucide-react';
import { HERITAGE_MONUMENTS_FALLBACK } from '../../data/heritageLocationsData';
import { getMonumentDisplayImage, getCategoryArchitecturalFallback } from '../../utils/historicalImageMap';

const PopularMonumentsPanel = ({
  popularMonuments = [],
  onSelectMonument,
  onViewAll,
}) => {
  // Use backend popular monuments if available; otherwise use the authentic curated top 5
  const displayList =
    popularMonuments && popularMonuments.length >= 5
      ? popularMonuments.slice(0, 5)
      : [
          HERITAGE_MONUMENTS_FALLBACK.find((m) => m.slug === 'taj-mahal'),
          HERITAGE_MONUMENTS_FALLBACK.find((m) => m.slug === 'golden-temple'),
          HERITAGE_MONUMENTS_FALLBACK.find((m) => m.slug === 'hampi'),
          HERITAGE_MONUMENTS_FALLBACK.find((m) => m.slug === 'red-fort'),
          HERITAGE_MONUMENTS_FALLBACK.find((m) => m.slug === 'ajanta-caves'),
        ].filter(Boolean);

  return (
    <div className="rounded-2xl bg-[#061522] border border-white/10 p-4 sm:p-5 shadow-xl text-left space-y-3.5">
      {/* Panel Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#F5B942]/15 text-[#F5B942]">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white font-serif">
              Popular by Visitors
            </h3>
            <p className="text-[10px] text-gray-400">Ranked by authentic community visits</p>
          </div>
        </div>

        {/* View All Link */}
        <button
          type="button"
          onClick={() => {
            if (onViewAll) onViewAll();
          }}
          className="text-xs font-semibold text-[#F5B942] hover:text-amber-300 underline-offset-2 hover:underline transition-colors cursor-pointer"
        >
          View All
        </button>
      </div>

      {/* Ranked Monuments List */}
      <div className="space-y-2">
        {displayList.map((m, index) => {
          const rank = index + 1;
          const isFirst = rank === 1;
          const thumb = getMonumentDisplayImage(m);

          return (
            <div
              key={m.slug || m._id || index}
              onClick={() => onSelectMonument && onSelectMonument(m)}
              className="group flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#F5B942]/40 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                {/* Rank Badge */}
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs font-mono shrink-0 shadow-sm ${
                    isFirst
                      ? 'bg-gradient-to-br from-[#F5B942] to-amber-500 text-[#050D18]'
                      : 'bg-[#050D18] text-gray-300 border border-white/10'
                  }`}
                >
                  {isFirst ? <Trophy className="w-3.5 h-3.5" /> : `#${rank}`}
                </div>

                {/* Monument Thumbnail */}
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden shrink-0 bg-black/40 border border-white/10">
                  <img
                    src={thumb}
                    alt={m.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = getRelevantFallback(m.category);
                    }}
                  />
                </div>

                {/* Name & City / State */}
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#F5B942] transition-colors truncate">
                    {m.name}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] text-gray-400 truncate">
                    <MapPin className="w-2.5 h-2.5 text-[#F5B942] shrink-0" />
                    <span className="truncate">
                      {m.city}, {m.state}
                    </span>
                  </div>
                </div>
              </div>

              {/* Star Rating & Navigation Arrow */}
              <div className="flex items-center gap-2 pl-2 shrink-0">
                <div className="flex items-center gap-1 text-xs">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white font-mono text-xs">
                    {m.rating || 4.8}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#F5B942] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PopularMonumentsPanel;