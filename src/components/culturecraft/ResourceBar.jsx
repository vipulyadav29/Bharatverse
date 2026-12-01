import React from 'react';
import { 
  Wheat, 
  Trees, 
  Mountain, 
  Coins, 
  Users, 
  Scroll, 
  TrendingUp 
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const RESOURCE_META = [
  {
    key: 'food',
    name: 'Food',
    nameHi: 'अन्न (भोजन)',
    icon: Wheat,
    color: 'from-amber-500/20 to-orange-500/10',
    borderColor: 'border-amber-500/30',
    textColor: 'text-amber-400',
    unit: 'grain',
    unitHi: 'धान्य',
  },
  {
    key: 'wood',
    name: 'Wood',
    nameHi: 'काष्ठ (लकड़ी)',
    icon: Trees,
    color: 'from-emerald-500/20 to-teal-500/10',
    borderColor: 'border-emerald-500/30',
    textColor: 'text-emerald-400',
    unit: 'timber',
    unitHi: 'दारु',
  },
  {
    key: 'stone',
    name: 'Stone',
    nameHi: 'पाषाण (पत्थर)',
    icon: Mountain,
    color: 'from-slate-400/20 to-zinc-500/10',
    borderColor: 'border-slate-400/30',
    textColor: 'text-slate-300',
    unit: 'quarry',
    unitHi: 'शिला',
  },
  {
    key: 'gold',
    name: 'Gold',
    nameHi: 'स्वर्ण (मुद्रा)',
    icon: Coins,
    color: 'from-yellow-400/25 to-[#F5B942]/10',
    borderColor: 'border-yellow-400/40',
    textColor: 'text-[#F5B942]',
    unit: 'dinara',
    unitHi: 'दीनार',
  },
  {
    key: 'people',
    name: 'People',
    nameHi: 'प्रजा (नागरिक)',
    icon: Users,
    color: 'from-cyan-500/20 to-blue-500/10',
    borderColor: 'border-cyan-500/30',
    textColor: 'text-cyan-400',
    unit: 'citizens',
    unitHi: 'जन',
  },
  {
    key: 'culture',
    name: 'Culture',
    nameHi: 'संस्कृति (ज्ञान)',
    icon: Scroll,
    color: 'from-purple-500/20 to-violet-500/10',
    borderColor: 'border-purple-500/30',
    textColor: 'text-purple-400',
    unit: 'shastras',
    unitHi: 'शास्त्र',
  },
];

const ResourceBar = ({ resources = {}, production = {} }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 text-left">
      {RESOURCE_META.map((meta) => {
        const Icon = meta.icon;
        const value = typeof resources[meta.key] === 'number' ? resources[meta.key] : 0;
        const rate = typeof production[meta.key] === 'number' ? production[meta.key] : 0;
        const displayName = isHindi ? meta.nameHi : meta.name;
        const displayUnit = isHindi ? meta.unitHi : meta.unit;

        return (
          <div
            key={meta.key}
            className={`relative rounded-2xl border ${meta.borderColor} bg-gradient-to-br ${meta.color} bg-[#071829]/90 p-3.5 sm:p-4 shadow-md backdrop-blur-md flex flex-col justify-between transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(5,13,24,0.4)]`}
          >
            {/* Top row: Icon & Resource Name */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg bg-black/40 border ${meta.borderColor} shrink-0`}>
                  <Icon className={`w-4 h-4 ${meta.textColor}`} />
                </div>
                <span className="text-xs font-bold text-gray-200 tracking-wide">
                  {displayName}
                </span>
              </div>

              {/* Rate badge (+rate/min) */}
              <span className={`inline-flex items-center gap-0.5 text-[10px] font-bold ${meta.textColor} bg-black/40 px-1.5 py-0.5 rounded-md border border-white/10`}>
                <TrendingUp className="w-2.5 h-2.5" />
                <span>+{rate}/{isHindi ? 'मि' : 'm'}</span>
              </span>
            </div>

            {/* Bottom row: Value Display */}
            <div className="mt-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight font-mono">
                  {value.toLocaleString()}
                </span>
                <span className="text-[10px] text-gray-400 font-medium">
                  {displayUnit}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ResourceBar;
