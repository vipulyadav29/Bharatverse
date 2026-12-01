import React from 'react';
import { 
  X, 
  ArrowUpCircle, 
  Coins, 
  Trees, 
  Mountain, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Shield, 
  Loader2 
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const BuildingModal = ({
  isOpen,
  building,
  resources = {},
  onClose,
  onUpgrade,
  isUpgrading,
}) => {
  const { isHindi } = useLanguage();
  if (!isOpen || !building) return null;

  const cost = building.upgradeCost || { gold: 100, wood: 50, stone: 50 };
  const canAfford =
    (resources.gold || 0) >= (cost.gold || 0) &&
    (resources.wood || 0) >= (cost.wood || 0) &&
    (resources.stone || 0) >= (cost.stone || 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-gradient-to-b from-[#091d33] to-[#071829] border border-[#F5B942]/40 shadow-2xl p-6 sm:p-7 space-y-5 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#F5B942]/20 border border-[#F5B942]/40 text-[#F5B942]">
              <Shield className="w-5 h-5 text-[#F5B942]" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white font-serif leading-tight">
                {building.name || building.buildingType}
              </h3>
              <span className="text-xs font-mono font-bold text-[#F5B942]">
                {isHindi ? `संरचना स्तर ${building.level}` : `Structure Level ${building.level}`}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Benefits & Production Info */}
        <div className="p-4 rounded-2xl bg-[#050D18] border border-white/10 space-y-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {isHindi ? 'संचालन लाभ एवं उत्पादन' : 'Operational Benefits & Yield'}
          </p>
          <p className="text-xs text-gray-200 leading-relaxed">
            {building.benefits || (isHindi ? 'आवश्यक सभ्यतागत ढाँचा एवं संसाधन उत्पादन प्रदान करता है।' : 'Provides essential civilizational infrastructure and resources.')}
          </p>
          {building.productionBonus && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium pt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>
                {isHindi
                  ? `प्रांतीय भंडार में +${building.productionBonus.amount} उत्पादन/मिनट जोड़ता है`
                  : `Generates +${building.productionBonus.amount} ${building.productionBonus.resource}/min to provincial storage`}
              </span>
            </div>
          )}
        </div>

        {/* Upgrade Requirements */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {isHindi ? `स्तर ${building.level + 1} पर अपग्रेड करने की लागत` : `Upgrade to Level ${building.level + 1} Cost`}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <div className={`p-2.5 rounded-xl border text-center ${
              (resources.gold || 0) >= (cost.gold || 0)
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}>
              <Coins className="w-4 h-4 mx-auto mb-1 text-[#F5B942]" />
              <p className="text-xs font-bold font-mono">{cost.gold || 0}</p>
              <p className="text-[10px] text-gray-400">{isHindi ? 'स्वर्ण' : 'Gold'}</p>
            </div>

            <div className={`p-2.5 rounded-xl border text-center ${
              (resources.wood || 0) >= (cost.wood || 0)
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}>
              <Trees className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
              <p className="text-xs font-bold font-mono">{cost.wood || 0}</p>
              <p className="text-[10px] text-gray-400">{isHindi ? 'काष्ठ' : 'Wood'}</p>
            </div>

            <div className={`p-2.5 rounded-xl border text-center ${
              (resources.stone || 0) >= (cost.stone || 0)
                ? 'bg-slate-400/10 border-slate-400/30 text-slate-300'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}>
              <Mountain className="w-4 h-4 mx-auto mb-1 text-slate-300" />
              <p className="text-xs font-bold font-mono">{cost.stone || 0}</p>
              <p className="text-[10px] text-gray-400">{isHindi ? 'पाषाण' : 'Stone'}</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex items-center justify-end gap-3 border-t border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300"
          >
            {isHindi ? 'रद्द करें' : 'Cancel'}
          </button>
          <button
            type="button"
            disabled={!canAfford || isUpgrading}
            onClick={() => onUpgrade && onUpgrade(building._id || building.id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
              canAfford
                ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow hover:scale-105 active:scale-95'
                : 'bg-white/10 text-gray-500 cursor-not-allowed opacity-60'
            }`}
          >
            {isUpgrading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#050D18]" />
                <span>{isHindi ? 'अपग्रेड हो रहा है...' : 'Upgrading...'}</span>
              </>
            ) : (
              <>
                <ArrowUpCircle className="w-4 h-4 text-[#050D18]" />
                <span>{isHindi ? 'संरचना अपग्रेड करें' : 'Upgrade Structure'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuildingModal;
