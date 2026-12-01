import React, { useState } from 'react';
import {
  Hammer,
  Wheat,
  Trees,
  Mountain,
  Coins,
  Scroll,
  TrendingUp,
  FlaskConical,
  ArrowRightLeft,
  BookMarked,
  Check,
  Plus,
  Loader2,
  AlertCircle,
  Sparkles,
  Layers,
  Store,
  Shield,
  Landmark,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const TABS = [
  { id: 'build', label: 'Build', labelHi: 'निर्माण', icon: Hammer },
  { id: 'resources', label: 'Resources', labelHi: 'संसाधन', icon: TrendingUp },
  { id: 'research', label: 'Research', labelHi: 'शोध एवं विद्या', icon: FlaskConical },
  { id: 'trade', label: 'Trade', labelHi: 'व्यापार', icon: ArrowRightLeft },
  { id: 'policies', label: 'Policies', labelHi: 'नीतियाँ', icon: BookMarked },
];

const BUILDINGS_LIST = [
  {
    type: 'Farm',
    name: 'Agricultural Terraces',
    nameHi: 'कृषि सोपान (खेत)',
    icon: Wheat,
    goldCost: 100,
    woodCost: 50,
    stoneCost: 20,
    benefit: '+15 Food/min & rural growth',
    benefitHi: '+१५ अन्न/मिनट एवं ग्रामीण समृद्धि',
    image: '/assets/monument-dholavira.jpg',
  },
  {
    type: 'Granary',
    name: 'Imperial Grain Silo',
    nameHi: 'शाही अन्नागार',
    icon: Layers,
    goldCost: 150,
    woodCost: 80,
    stoneCost: 40,
    benefit: '+10 Food/min & +5% Economy',
    benefitHi: '+१० अन्न/मिनट एवं +५% अर्थव्यवस्था',
    image: '/assets/monument-harappa.jpg',
  },
  {
    type: 'House',
    name: 'Citizen Haveli',
    nameHi: 'नागरिक हवेली',
    icon: Landmark,
    goldCost: 80,
    woodCost: 40,
    stoneCost: 30,
    benefit: '+20 People/min & +4% Happiness',
    benefitHi: '+२० प्रजा/मिनट एवं +४% प्रसन्नता',
    image: '/assets/monument-hawa-mahal.jpg',
  },
  {
    type: 'Temple',
    name: 'Dharmic Sanctum',
    nameHi: 'धार्मिक गर्भगृह',
    icon: Sparkles,
    goldCost: 200,
    woodCost: 100,
    stoneCost: 120,
    benefit: '+15 Culture/min & +8% Culture',
    benefitHi: '+१५ संस्कृति/मिनट एवं +८% सांस्कृतिक विकास',
    image: '/assets/topics/indian-temple-architecture.jpg',
  },
  {
    type: 'Barracks',
    name: 'Warrior Cantonment',
    nameHi: 'योद्धा छावनी',
    icon: Shield,
    goldCost: 180,
    woodCost: 90,
    stoneCost: 80,
    benefit: '+12% Military & defense garrison',
    benefitHi: '+१२% सैन्य शक्ति एवं दुर्ग सुरक्षा',
    image: '/assets/monument-chittorgarh.jpg',
  },
  {
    type: 'Market',
    name: 'Merchants Bazaar',
    nameHi: 'व्यापारी बाज़ार',
    icon: Store,
    goldCost: 150,
    woodCost: 80,
    stoneCost: 50,
    benefit: '+15 Gold/min & +6% Economy',
    benefitHi: '+१५ स्वर्ण/मिनट एवं +६% अर्थव्यवस्था',
    image: '/assets/game-traditional-games.jpg',
  },
];

const BuildingShopTabs = ({
  resources = {},
  production = {},
  research = [],
  policies = [],
  selectedPolicies = [],
  onBuildBuilding,
  onStartResearch,
  onExecuteTrade,
  onTogglePolicy,
  actionLoading,
}) => {
  const [activeTab, setActiveTab] = useState('build');
  const { isHindi } = useLanguage();

  // Trade form state
  const [tradeOffer, setTradeOffer] = useState('food');
  const [tradeOfferAmount, setTradeOfferAmount] = useState(100);
  const [tradeReceive, setTradeReceive] = useState('gold');

  // Calculate barter conversion rate
  const getExchangeAmount = () => {
    if (tradeOffer === 'food' && tradeReceive === 'gold') return 40;
    if (tradeOffer === 'wood' && tradeReceive === 'stone') return 70;
    if (tradeOffer === 'stone' && tradeReceive === 'gold') return 50;
    if (tradeOffer === 'gold' && tradeReceive === 'culture') return 60;
    return Math.floor(tradeOfferAmount * 0.5);
  };

  const handleTradeSubmit = () => {
    if (onExecuteTrade) {
      onExecuteTrade({
        offerResource: tradeOffer,
        offerAmount: tradeOfferAmount,
        receiveResource: tradeReceive,
        receiveAmount: getExchangeAmount(),
      });
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-xl overflow-hidden text-left">
      {/* Tab Navigation Header */}
      <div className="flex items-center overflow-x-auto border-b border-white/10 bg-[#050D18]/70 px-4 pt-3 gap-2 scrollbar-none">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const label = isHindi ? tab.labelHi : tab.label;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-t-2xl text-xs sm:text-sm font-bold transition-all border-b-2 cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-[#071829] text-[#F5B942] border-[#F5B942] shadow-inner'
                  : 'text-gray-400 hover:text-white border-transparent hover:bg-white/5'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#F5B942]' : 'text-gray-400'}`} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body Content */}
      <div className="p-4 sm:p-6">
        {/* ========================================= */}
        {/* 1. BUILD TAB */}
        {/* ========================================= */}
        {activeTab === 'build' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {BUILDINGS_LIST.map((b) => {
              const canAfford =
                (resources.gold || 0) >= b.goldCost &&
                (resources.wood || 0) >= b.woodCost &&
                (resources.stone || 0) >= b.stoneCost;
              const bName = isHindi ? b.nameHi : b.name;
              const bBenefit = isHindi ? b.benefitHi : b.benefit;

              return (
                <div
                  key={b.type}
                  className="rounded-2xl border border-white/10 bg-[#050D18]/80 p-3.5 sm:p-4 flex flex-col justify-between space-y-3 hover:border-[#F5B942]/40 transition-all duration-200"
                >
                  {/* Top info with thumbnail */}
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-black/40 border border-white/10 shrink-0 relative">
                      <img
                        src={b.image}
                        alt={bName}
                        className="w-full h-full object-cover opacity-80"
                      />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                        {bName}
                      </h4>
                      <p className="text-[11px] text-gray-300 leading-snug">
                        {bBenefit}
                      </p>
                    </div>
                  </div>

                  {/* Cost Pill Row */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-2 text-gray-300 font-mono">
                      <span className="flex items-center gap-0.5 text-[#F5B942]">
                        <Coins className="w-3 h-3" />
                        {b.goldCost}
                      </span>
                      <span className="flex items-center gap-0.5 text-emerald-400">
                        <Trees className="w-3 h-3" />
                        {b.woodCost}
                      </span>
                      {b.stoneCost > 0 && (
                        <span className="flex items-center gap-0.5 text-slate-300">
                          <Mountain className="w-3 h-3" />
                          {b.stoneCost}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!canAfford || actionLoading}
                      onClick={() => onBuildBuilding && onBuildBuilding(b.type)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1 cursor-pointer ${
                        canAfford
                          ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow hover:scale-105 active:scale-95'
                          : 'bg-white/10 text-gray-500 cursor-not-allowed opacity-60'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isHindi ? 'निर्माण करें' : 'Build'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ========================================= */}
        {/* 2. RESOURCES TAB */}
        {/* ========================================= */}
        {activeTab === 'resources' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#050D18]/80 border border-white/10 space-y-2">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#F5B942]" />
                Imperial Resource Production Allocation
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Resource yields are generated continuously on the server using ancient irrigation canals, quarry smiths, agricultural terraces, and trade guilds.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { name: 'Agriculture & Terraces', res: 'Food', rate: production.food || 20, icon: Wheat, color: 'text-amber-400' },
                { name: 'Forestry & Carpenters', res: 'Wood', rate: production.wood || 15, icon: Trees, color: 'text-emerald-400' },
                { name: 'Sandstone Masonry', res: 'Stone', rate: production.stone || 12, icon: Mountain, color: 'text-slate-300' },
                { name: 'Bazaar Guild Coinage', res: 'Gold', rate: production.gold || 5, icon: Coins, color: 'text-[#F5B942]' },
                { name: 'Metropolitan Census', res: 'People', rate: production.people || 30, icon: Landmark, color: 'text-cyan-400' },
                { name: 'Vedic & Temple Shastras', res: 'Culture', rate: production.culture || 8, icon: Scroll, color: 'text-purple-400' },
              ].map((r, i) => {
                const Icon = r.icon;
                return (
                  <div key={i} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-black/40">
                        <Icon className={`w-4 h-4 ${r.color}`} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{r.name}</p>
                        <p className="text-[10px] text-gray-400">{r.res} Production</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#F5B942] bg-[#F5B942]/10 px-2 py-0.5 rounded-lg">
                      +{r.rate}/min
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* 3. RESEARCH TAB */}
        {/* ========================================= */}
        {activeTab === 'research' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {research.map((proj) => {
              const isCompleted = proj.status === 'completed';
              const canAfford =
                (resources.gold || 0) >= (proj.cost?.gold || 0) &&
                (resources.wood || 0) >= (proj.cost?.wood || 0) &&
                (resources.stone || 0) >= (proj.cost?.stone || 0) &&
                (resources.culture || 0) >= (proj.cost?.culture || 0);

              return (
                <div
                  key={proj._id || proj.researchType}
                  className={`p-4 rounded-2xl border transition-all space-y-3 flex flex-col justify-between ${
                    isCompleted
                      ? 'bg-emerald-950/20 border-emerald-500/40'
                      : 'bg-[#050D18]/80 border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                        <FlaskConical className={`w-4 h-4 ${isCompleted ? 'text-emerald-400' : 'text-[#F5B942]'}`} />
                        <span>{proj.title}</span>
                      </h4>
                      {isCompleted && (
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                          Mastered
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {proj.description}
                    </p>
                    {proj.rewards?.description && (
                      <p className="text-[11px] text-[#F5B942] font-medium">
                        ✨ Bonus: {proj.rewards.description}
                      </p>
                    )}
                  </div>

                  {/* Cost & Action Row */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-gray-300 font-mono text-[11px]">
                      <span>🪙 {proj.cost?.gold}</span>
                      <span>🪵 {proj.cost?.wood}</span>
                      <span>📜 {proj.cost?.culture}</span>
                    </div>

                    {!isCompleted ? (
                      <button
                        type="button"
                        disabled={!canAfford || actionLoading}
                        onClick={() => onStartResearch && onStartResearch(proj._id || proj.id)}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                          canAfford
                            ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow hover:scale-105'
                            : 'bg-white/10 text-gray-500 cursor-not-allowed opacity-60'
                        }`}
                      >
                        Research
                      </button>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        Active
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ========================================= */}
        {/* 4. TRADE TAB */}
        {/* ========================================= */}
        {activeTab === 'trade' && (
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="p-4 rounded-2xl bg-[#050D18]/80 border border-white/10 space-y-1.5 text-center">
              <h4 className="text-sm font-bold text-white flex items-center justify-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-[#F5B942]" />
                Imperial Caravan Barter Guild
              </h4>
              <p className="text-xs text-gray-300">
                Exchange surplus commodities with allied kingdoms along the Silk & Spice maritime routes.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#050D18]/90 border border-[#F5B942]/30 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                {/* Offer Resource */}
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400 font-semibold uppercase">You Offer</label>
                  <select
                    value={tradeOffer}
                    onChange={(e) => setTradeOffer(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white text-xs outline-none focus:border-[#F5B942]"
                  >
                    <option value="food">Food ({resources.food || 0} in stock)</option>
                    <option value="wood">Wood ({resources.wood || 0} in stock)</option>
                    <option value="stone">Stone ({resources.stone || 0} in stock)</option>
                    <option value="gold">Gold ({resources.gold || 0} in stock)</option>
                  </select>
                  <input
                    type="number"
                    min="10"
                    step="10"
                    value={tradeOfferAmount}
                    onChange={(e) => setTradeOfferAmount(Math.max(10, parseInt(e.target.value, 10) || 10))}
                    className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white text-xs font-mono outline-none focus:border-[#F5B942]"
                  />
                </div>

                {/* Receive Resource */}
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400 font-semibold uppercase">You Receive</label>
                  <select
                    value={tradeReceive}
                    onChange={(e) => setTradeReceive(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white text-xs outline-none focus:border-[#F5B942]"
                  >
                    <option value="gold">Gold Coinage</option>
                    <option value="stone">Quarry Stone</option>
                    <option value="wood">Timber Logs</option>
                    <option value="culture">Sacred Shastras (Culture)</option>
                  </select>
                  <div className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-[#F5B942] text-xs font-mono font-bold flex items-center justify-between">
                    <span>+{getExchangeAmount()}</span>
                    <span className="text-[10px] text-gray-400 uppercase">{tradeReceive}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  disabled={actionLoading || (resources[tradeOffer] || 0) < tradeOfferAmount}
                  onClick={handleTradeSubmit}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs shadow hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                >
                  Confirm Barter Exchange
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* 5. POLICIES TAB */}
        {/* ========================================= */}
        {activeTab === 'policies' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-gray-400 border-b border-white/10 pb-2">
              <span>Select up to 3 imperial edicts to influence your civilization</span>
              <span className="font-bold text-[#F5B942]">
                {selectedPolicies.length} / 3 Active Edicts
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {policies.map((p) => {
                const isSelected = selectedPolicies.includes(p.name);

                return (
                  <div
                    key={p.name}
                    className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                      isSelected
                        ? 'bg-[#F5B942]/15 border-[#F5B942] shadow-[0_0_15px_rgba(245,185,66,0.2)]'
                        : 'bg-[#050D18]/80 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                          <BookMarked className={`w-4 h-4 ${isSelected ? 'text-[#F5B942]' : 'text-gray-400'}`} />
                          <span>{p.name}</span>
                        </h4>
                        {isSelected && (
                          <span className="text-[10px] font-bold text-[#050D18] bg-[#F5B942] px-1.5 py-0.2 rounded uppercase">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/10 text-right">
                      <button
                        type="button"
                        disabled={actionLoading}
                        onClick={() => onTogglePolicy && onTogglePolicy(p.name)}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/40'
                            : 'bg-white/10 text-gray-200 hover:bg-[#F5B942]/20 hover:text-[#F5B942]'
                        }`}
                      >
                        {isSelected ? 'Repeal Edict' : 'Enact Edict'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BuildingShopTabs;
