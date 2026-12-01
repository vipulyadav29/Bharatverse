import React from 'react';
import { Play, Sparkles, BookMarked, HelpCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const GameTutorialCard = ({ onOpenTutorial }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-5 sm:p-6 text-left space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-[#F5B942]" />
          <h3 className="text-lg font-bold text-white font-serif tracking-tight">
            {isHindi ? 'खेल ट्यूटोरियल' : 'Game Tutorial'}
          </h3>
        </div>
        <span className="text-[11px] font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
          {isHindi ? 'संवादात्मक मार्गदर्शिका' : 'Interactive Guide'}
        </span>
      </div>

      {/* Tutorial Video / Visual Thumbnail */}
      <div
        className="group relative h-40 w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 cursor-pointer"
        onClick={onOpenTutorial}
      >
        <img
          src="/assets/card-bharat-games.png"
          alt="Chaturanga & Pachisi Tutorial"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Center Pulsing Play Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#F5B942] text-black flex items-center justify-center shadow-xl shadow-[#F5B942]/30 transition-transform duration-300 group-hover:scale-110">
            <Play className="w-5 h-5 fill-black translate-x-0.5" />
          </div>
        </div>

        <div className="absolute bottom-3 left-3 right-3 text-xs text-white font-medium drop-shadow flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
            {isHindi ? '४ चरणों का मास्टरक्लास' : '4 Step Masterclass'}
          </span>
          <span className="bg-black/60 px-2 py-0.5 rounded text-[10px]">
            {isHindi ? 'आरंभिक सुलभ' : 'Beginner Friendly'}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
        {isHindi
          ? 'प्राचीन पट व्यवस्था, मोहरों की चाल (राजा, मंत्री, गज, अश्व, रथ), रणनीतिक दांव और विजय नियमों को मिनटों में समझें।'
          : 'Learn ancient board setup, piece movements (Raja, Mantri, War Elephants), tactical captures, and victory conditions in minutes.'}
      </p>

      {/* Action Button */}
      <button
        type="button"
        onClick={onOpenTutorial}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs sm:text-sm shadow-md transition-all duration-200 cursor-pointer hover:scale-[1.01]"
      >
        <Play className="w-4 h-4 fill-black" />
        <span>{isHindi ? 'ट्यूटोरियल देखें / पढ़ें' : 'Watch / Read Tutorial'}</span>
      </button>
    </div>
  );
};

export default GameTutorialCard;
