import React from 'react';
import { Search, X, LayoutGrid, List, SlidersHorizontal, MapPin, Calendar, ArrowUpDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { STATE_TRANSLATIONS, CATEGORY_TRANSLATIONS } from '../../utils/dynamicTranslations';

const RAW_STATES = [
  'All States',
  'Uttar Pradesh',
  'Delhi',
  'Karnataka',
  'Odisha',
  'Rajasthan',
  'Maharashtra',
  'Tamil Nadu',
  'Punjab',
  'Madhya Pradesh',
  'Gujarat',
  'Bihar',
  'Telangana',
  'West Bengal',
  'Assam',
];

const RAW_PERIODS = [
  'All Periods',
  'Ancient India',
  'Medieval India',
  'Mughal Era',
  'Colonial Era',
  'Modern India',
];

const ExploreToolbar = ({
  searchQuery,
  onSearchChange,
  selectedState,
  onStateChange,
  selectedPeriod,
  onPeriodChange,
  selectedSort,
  onSortChange,
  viewMode,
  onViewModeChange,
  totalResults = 0,
}) => {
  const { isHindi } = useLanguage();

  const SORTS = [
    { id: 'popularity', label: isHindi ? 'लोकप्रियता अनुसार' : 'Sort by Popularity' },
    { id: 'rating', label: isHindi ? 'सर्वोच्च रेटिंग' : 'Highest Rated' },
    { id: 'alphabetical', label: isHindi ? 'वर्णमाला क्रम' : 'Alphabetical' },
    { id: 'recent', label: isHindi ? 'हाल ही में जोड़े गए' : 'Recently Added' },
  ];

  return (
    <div className="rounded-2xl bg-[#061522]/90 border border-white/10 p-4 sm:p-5 shadow-lg space-y-4 text-left">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={isHindi ? "स्मारक, शहर, राजवंश या वास्तुकला खोजें..." : "Search monuments by name, city, dynasty..."}
            className="w-full bg-[#050D18] border border-white/10 rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#F5B942] focus:ring-1 focus:ring-[#F5B942]/40 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dropdowns & View Toggle */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* State Dropdown */}
          <div className="relative">
            <select
              value={selectedState}
              onChange={(e) => onStateChange(e.target.value)}
              className="bg-[#050D18] border border-white/10 text-xs sm:text-sm text-gray-200 rounded-xl px-3.5 py-2.5 appearance-none pr-8 cursor-pointer hover:border-[#F5B942]/40 focus:outline-none focus:border-[#F5B942]"
            >
              {RAW_STATES.map((s) => (
                <option key={s} value={s} className="bg-[#050D18] text-white">
                  {s === 'All States' ? (isHindi ? 'सभी राज्य' : 'All States') : (isHindi && STATE_TRANSLATIONS[s] ? STATE_TRANSLATIONS[s] : s)}
                </option>
              ))}
            </select>
            <MapPin className="w-3.5 h-3.5 text-[#F5B942] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Historical Period Dropdown */}
          <div className="relative">
            <select
              value={selectedPeriod}
              onChange={(e) => onPeriodChange(e.target.value)}
              className="bg-[#050D18] border border-white/10 text-xs sm:text-sm text-gray-200 rounded-xl px-3.5 py-2.5 appearance-none pr-8 cursor-pointer hover:border-[#F5B942]/40 focus:outline-none focus:border-[#F5B942]"
            >
              {RAW_PERIODS.map((p) => (
                <option key={p} value={p} className="bg-[#050D18] text-white">
                  {p === 'All Periods' ? (isHindi ? 'सभी कालखंड' : 'All Periods') : (isHindi && CATEGORY_TRANSLATIONS[p] ? CATEGORY_TRANSLATIONS[p] : p)}
                </option>
              ))}
            </select>
            <Calendar className="w-3.5 h-3.5 text-[#F5B942] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Sorting Dropdown */}
          <div className="relative">
            <select
              value={selectedSort}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-[#050D18] border border-white/10 text-xs sm:text-sm text-gray-200 rounded-xl px-3.5 py-2.5 appearance-none pr-8 cursor-pointer hover:border-[#F5B942]/40 focus:outline-none focus:border-[#F5B942]"
            >
              {SORTS.map((st) => (
                <option key={st.id} value={st.id} className="bg-[#050D18] text-white">
                  {st.label}
                </option>
              ))}
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-[#F5B942] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Grid vs List View Toggle */}
          <div className="flex items-center p-0.5 rounded-xl bg-[#050D18] border border-white/10">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              title={isHindi ? "ग्रिड दृश्य" : "Grid View"}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              title={isHindi ? "सूची दृश्य" : "List View"}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Count & Active Filters Strip */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#F5B942]" />
          <span>
            {isHindi ? (
              <>प्रदर्शित <strong className="text-white">{totalResults}</strong> ऐतिहासिक स्मारक</>
            ) : (
              <>Showing <strong className="text-white">{totalResults}</strong> Heritage Monuments</>
            )}
          </span>
        </div>

        {(searchQuery || selectedState !== 'All States' || selectedPeriod !== 'All Periods') && (
          <button
            onClick={() => {
              onSearchChange('');
              onStateChange('All States');
              onPeriodChange('All Periods');
            }}
            className="text-xs text-[#F5B942] hover:underline font-semibold cursor-pointer"
          >
            {isHindi ? 'सभी फ़िल्टर हटाएं' : 'Clear All Filters'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ExploreToolbar;
