import React, { useState } from 'react';
import { 
  Building2, 
  Swords, 
  Sparkles, 
  Coins, 
  Smile, 
  ChevronRight, 
  X, 
  BarChart3,
  ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const STAT_CONFIG = [
  {
    key: 'infrastructure',
    label: 'Infrastructure',
    labelHi: 'बुनियादी ढाँचा',
    icon: Building2,
    color: 'from-blue-500 to-cyan-500',
    barColor: 'bg-cyan-400',
    description: 'Roads, irrigation canals, granaries and structural civic engineering.',
    descriptionHi: 'सड़कें, सिंचाई नहरें, अन्नागार एवं नागरिक संरचनात्मक इंजीनियरिंग।',
  },
  {
    key: 'militaryStrength',
    label: 'Military Strength',
    labelHi: 'सैन्य शक्ति',
    icon: Swords,
    color: 'from-red-500 to-amber-500',
    barColor: 'bg-red-400',
    description: 'Elephant divisions, chariot cantonments, fortress walls and garrison discipline.',
    descriptionHi: 'गज सेना, रथ छावनियाँ, दुर्ग की प्राचीरें एवं अनुशासित सैन्य बल।',
  },
  {
    key: 'culturalGrowth',
    label: 'Cultural Growth',
    labelHi: 'सांस्कृतिक विकास',
    icon: Sparkles,
    color: 'from-purple-500 to-pink-500',
    barColor: 'bg-purple-400',
    description: 'Temple architecture, philosophy shastras, sculpture traditions and arts.',
    descriptionHi: 'मंदिर स्थापत्य, दर्शन शास्त्र, मूर्तिकला परंपराएँ एवं शास्त्रीय कलाएँ।',
  },
  {
    key: 'economicStability',
    label: 'Economic Stability',
    labelHi: 'आर्थिक स्थिरता',
    icon: Coins,
    color: 'from-amber-400 to-yellow-500',
    barColor: 'bg-[#F5B942]',
    description: 'Bazaar commerce, silver Rupiya reserves, trade caravans and guild trust.',
    descriptionHi: 'बाज़ार वाणिज्य, रजत रूप्य भंडार, व्यापारिक काफिले एवं श्रेणी साख।',
  },
  {
    key: 'happiness',
    label: 'Happiness',
    labelHi: 'प्रजा की प्रसन्नता',
    icon: Smile,
    color: 'from-emerald-400 to-teal-500',
    barColor: 'bg-emerald-400',
    description: 'Food abundance, spiritual festivals, civic peace and fair justice.',
    descriptionHi: 'अन्न प्रचुरता, धार्मिक उत्सव, नागरिक शांति एवं निष्पक्ष न्याय।',
  },
];

const CivilizationStatsPanel = ({ statistics = {} }) => {
  const [detailsModal, setDetailsModal] = useState(false);
  const { isHindi } = useLanguage();

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-5 sm:p-6 text-left space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#F5B942]" />
            <h3 className="text-base sm:text-lg font-bold text-white font-serif tracking-tight">
              {isHindi ? 'सभ्यता सांख्यिकी' : 'Civilization Stats'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setDetailsModal(true)}
            className="text-xs text-[#F5B942] hover:text-amber-300 font-semibold cursor-pointer hover:underline flex items-center gap-0.5"
          >
            <span>{isHindi ? 'विवरण देखें' : 'View Details'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 5 Indicator Bars */}
        <div className="space-y-3.5">
          {STAT_CONFIG.map((item) => {
            const Icon = item.icon;
            const val = typeof statistics[item.key] === 'number' ? statistics[item.key] : 70;
            const label = isHindi ? item.labelHi : item.label;

            return (
              <div key={item.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-gray-300" />
                    <span className="font-semibold text-gray-200">{label}</span>
                  </div>
                  <span className="font-mono font-bold text-[#F5B942] text-xs sm:text-sm">
                    {val}%
                  </span>
                </div>

                {/* Bar */}
                <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/10">
                  <div
                    className={`h-full ${item.barColor} rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(245,185,66,0.3)]`}
                    style={{ width: `${Math.max(5, Math.min(100, val))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* View Details Breakdown Modal */}
      {detailsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setDetailsModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#071829] border border-[#F5B942]/40 shadow-2xl p-6 sm:p-7 space-y-5 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#F5B942]" />
                <h3 className="text-lg font-bold text-white font-serif">
                  {isHindi ? 'सभ्यता स्थिति का विस्तृत विश्लेषण' : 'Civilization Status Breakdown'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailsModal(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List of factors */}
            <div className="space-y-3.5 max-h-[60vh] overflow-y-auto pr-1">
              {STAT_CONFIG.map((item) => {
                const Icon = item.icon;
                const val = typeof statistics[item.key] === 'number' ? statistics[item.key] : 70;
                const label = isHindi ? item.labelHi : item.label;
                const desc = isHindi ? item.descriptionHi : item.description;

                return (
                  <div key={item.key} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#F5B942]" />
                        <span className="text-sm font-bold text-white">{label}</span>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#F5B942] bg-[#F5B942]/10 px-2 py-0.5 rounded-md">
                        {val}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-white/10 text-right">
              <button
                type="button"
                onClick={() => setDetailsModal(false)}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs"
              >
                {isHindi ? 'रिपोर्ट बंद करें' : 'Close Report'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CivilizationStatsPanel;
