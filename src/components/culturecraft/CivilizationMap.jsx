import React, { useState } from 'react';
import { 
  Plus, 
  Minus, 
  RotateCcw, 
  Maximize2, 
  Landmark, 
  Wheat, 
  Shield, 
  Store, 
  BookOpen, 
  Sparkles,
  Layers,
  Award
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { CIVILIZATION_TRANSLATIONS } from '../../utils/dynamicTranslations';

const getBuildingIcon = (type) => {
  switch (type) {
    case 'Farm':
      return <Wheat className="w-4 h-4 text-amber-400" />;
    case 'Granary':
      return <Layers className="w-4 h-4 text-orange-400" />;
    case 'Temple':
      return <Sparkles className="w-4 h-4 text-purple-400" />;
    case 'Palace':
      return <Landmark className="w-4 h-4 text-[#F5B942]" />;
    case 'Barracks':
      return <Shield className="w-4 h-4 text-emerald-400" />;
    case 'Market':
      return <Store className="w-4 h-4 text-cyan-400" />;
    case 'University':
      return <BookOpen className="w-4 h-4 text-blue-400" />;
    default:
      return <Landmark className="w-4 h-4 text-[#F5B942]" />;
  }
};

const CivilizationMap = ({
  buildings = [],
  civilizationName = 'Maurya Empire',
  onSelectBuilding,
  selectedBuildingId,
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const { isHindi } = useLanguage();

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(1.4, prev + 0.1));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(0.8, prev - 0.1));
  const handleResetZoom = () => setZoomLevel(1);

  const civDisplayName = isHindi
    ? (CIVILIZATION_TRANSLATIONS[civilizationName]?.name || civilizationName)
    : civilizationName;

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#F5B942]/30 shadow-2xl bg-[#071727] text-left select-none">
      {/* Top Map Header Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="px-3.5 py-1.5 rounded-full bg-[#050D18]/85 backdrop-blur-md border border-[#F5B942]/40 text-xs font-bold text-white flex items-center gap-2 shadow-lg pointer-events-auto">
          <Landmark className="w-3.5 h-3.5 text-[#F5B942]" />
          <span>{civDisplayName} {isHindi ? 'प्रांतीय मानचित्र' : 'Provincial Map'}</span>
          <span className="text-[10px] bg-[#F5B942] text-[#050D18] px-1.5 py-0.2 rounded font-extrabold uppercase">
            {buildings.length} {isHindi ? 'संरचनाएं' : 'Structures'}
          </span>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1.5 bg-[#050D18]/85 backdrop-blur-md border border-white/15 p-1 rounded-2xl shadow-lg pointer-events-auto">
          <button
            type="button"
            onClick={handleZoomIn}
            title="Zoom In"
            className="p-1.5 rounded-xl hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            title="Zoom Out"
            className="p-1.5 rounded-xl hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            title="Reset Zoom"
            className="p-1.5 rounded-xl hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Map Canvas with Scalable Viewport */}
      <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[500px] overflow-hidden bg-gradient-to-b from-[#091a2e] via-[#0b2440] to-[#071829]">
        <div
          className="relative w-full h-full transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Detailed Historical Civilization Landscape Image */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-65 mix-blend-luminosity"
            style={{
              backgroundImage: `url('/assets/art-culturecraft.png')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050D18]/80 via-transparent to-[#050D18]/40" />

          {/* Interactive Building Markers Pinned on Map */}
          {buildings.map((building) => {
            const isSelected = selectedBuildingId === (building._id || building.id);
            const posX = building.position?.x ?? 50;
            const posY = building.position?.y ?? 50;

            return (
              <div
                key={building._id || building.name}
                onClick={() => onSelectBuilding && onSelectBuilding(building)}
                style={{
                  left: `${posX}%`,
                  top: `${posY}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10 transition-transform duration-200 hover:scale-110 active:scale-95`}
              >
                {/* Marker Pill & Badge */}
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl shadow-2xl backdrop-blur-md border transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] border-white font-extrabold ring-4 ring-[#F5B942]/40 scale-105'
                      : 'bg-[#050D18]/90 text-white border-[#F5B942]/50 hover:border-[#F5B942]'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-black/20' : 'bg-white/10'
                    }`}
                  >
                    {getBuildingIcon(building.buildingType)}
                  </div>

                  <div className="flex flex-col text-left leading-none">
                    <span className="text-[11px] font-bold truncate max-w-[80px] sm:max-w-[100px]">
                      {building.buildingType || building.name}
                    </span>
                    <span
                      className={`text-[9px] font-mono mt-0.5 ${
                        isSelected ? 'text-[#050D18]' : 'text-[#F5B942]'
                      }`}
                    >
                      Lvl {building.level}
                    </span>
                  </div>
                </div>

                {/* Pulsing Base Ring */}
                <div
                  className={`w-3 h-3 mx-auto mt-1 rounded-full border-2 ${
                    isSelected ? 'bg-white border-[#F5B942] animate-ping' : 'bg-[#F5B942] border-[#050D18]'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Bottom Legend / Compass Info */}
      <div className="p-3 bg-[#050D18]/90 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-gray-400 gap-2">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
          Click any structure to view upgrades, production and civic bonuses
        </span>
        <span className="font-mono text-gray-500">
          Scale: 1:5000 • Imperial Survey
        </span>
      </div>
    </div>
  );
};

export default CivilizationMap;
