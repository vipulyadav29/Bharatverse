import React from 'react';
import { Compass, CheckCircle2, Heart, Map, Sparkles } from 'lucide-react';

const ExplorationStatsBar = ({ stats }) => {
  const visitedCount = stats?.totalVisited || 0;
  const totalCount = stats?.totalMonuments || 30;
  const favCount = stats?.totalFavourites || 0;
  const regionsCount = stats?.regionsExploredCount || 0;
  const percent = stats?.completionPercentage || 0;

  return (
    <div className="rounded-2xl bg-[#061522] border border-[#F5B942]/30 p-4 sm:p-5 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 text-left">
      {/* Left: Overall Exploration Progress */}
      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-[#F5B942]/20 to-[#E9A52D]/10 text-[#F5B942] border border-[#F5B942]/30 shrink-0">
          <Compass className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-white font-serif">
              Your Exploration Journey
            </h4>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5B942] px-2 py-0.5 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/20">
              Personal Record
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            Discover monuments, mark your physical visits, and save your favourite landmarks.
          </p>
        </div>
      </div>

      {/* Right: Metrics Chips */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto justify-start md:justify-end">
        {/* Visited */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-gray-300">Visited:</span>
          <strong className="text-white font-mono">{visitedCount} / {totalCount}</strong>
        </div>

        {/* Favourites */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs">
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          <span className="text-gray-300">Saved:</span>
          <strong className="text-white font-mono">{favCount}</strong>
        </div>

        {/* Regions */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs">
          <Map className="w-3.5 h-3.5 text-sky-400" />
          <span className="text-gray-300">Regions:</span>
          <strong className="text-white font-mono">{regionsCount} / 6</strong>
        </div>

        {/* Completion % */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5B942]/20 to-[#E9A52D]/10 border border-[#F5B942]/40 text-xs text-[#F5B942] font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{percent}% Complete</span>
        </div>
      </div>
    </div>
  );
};

export default ExplorationStatsBar;
