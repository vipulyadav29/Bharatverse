import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import {
  MapPin,
  Sparkles,
  RotateCcw,
  Plus,
  Minus,
  KeyRound,
  ChevronRight,
  Layers,
  Globe2,
  Mountain,
  AlertTriangle,
} from 'lucide-react';
import { MARKER_CATEGORIES } from '../../data/heritageLocationsData';
import {
  getMonumentDisplayImage,
  getCategoryArchitecturalFallback,
} from '../../utils/historicalImageMap';

const INITIAL_CENTER = { lat: 22.5, lng: 79.0 };
const INITIAL_ZOOM = 5;

// Singleton promise for loading Google Maps JavaScript API to prevent multiple script tags
let googleMapsScriptPromise = null;

const loadGoogleMapsScript = (apiKey) => {
  // If already loaded and maps namespace is available
  if (typeof window !== 'undefined' && window.google?.maps?.Map) {
    return Promise.resolve(window.google);
  }

  if (googleMapsScriptPromise) {
    return googleMapsScriptPromise;
  }

  googleMapsScriptPromise = new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      return reject(new Error('Window object not available.'));
    }

    // Check if script tag already exists in document
    const existingScript = document.getElementById('google-maps-js-sdk');
    if (existingScript) {
      if (window.google?.maps?.Map) {
        return resolve(window.google);
      }
      // Wait for existing script to load
      existingScript.addEventListener('load', () => resolve(window.google));
      existingScript.addEventListener('error', () =>
        reject(new Error('Existing Google Maps script failed to load.'))
      );
      return;
    }

    // Unique callback name on window
    const callbackName = '__bharatverseGoogleMapsCallback_' + Math.random().toString(36).substring(2, 9);
    window[callbackName] = () => {
      try {
        delete window[callbackName];
      } catch {
        window[callbackName] = undefined;
      }
      resolve(window.google);
    };

    const script = document.createElement('script');
    script.id = 'google-maps-js-sdk';
    script.type = 'text/javascript';
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&v=weekly&loading=async&callback=${callbackName}`;

    script.onerror = () => {
      googleMapsScriptPromise = null;
      try {
        delete window[callbackName];
      } catch {
        window[callbackName] = undefined;
      }
      reject(new Error('Failed to download Google Maps JavaScript API. Please check your network or API key.'));
    };

    document.head.appendChild(script);
  });

  return googleMapsScriptPromise;
};

const InteractiveIndiaMap = ({
  monuments = [],
  onSelectMonument,
  selectedMonument = null,
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const infoWindowRef = useRef(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeLegendFilter, setActiveLegendFilter] = useState('All');
  const [mapType, setMapType] = useState('hybrid'); // 'hybrid', 'satellite', or 'terrain'
  const [apiError, setApiError] = useState(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [isLoadingApi, setIsLoadingApi] = useState(false);

  // Read Google Maps API Key securely via Vite
  const API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  const isKeyConfigured = Boolean(
    API_KEY &&
    API_KEY !== 'your_google_maps_api_key' &&
    API_KEY !== 'YOUR_ACTUAL_API_KEY' &&
    API_KEY !== 'placeholder' &&
    !API_KEY.includes('your_') &&
    !API_KEY.includes('YOUR_')
  );

  // Filter monuments by legend category
  const filteredMonuments = useMemo(() => {
    if (!monuments || monuments.length === 0) return [];

    return monuments.filter((m) => {
      if (!m.coordinates || typeof m.coordinates.lat !== 'number' || typeof m.coordinates.lng !== 'number') {
        return false;
      }

      if (activeLegendFilter === 'All') return true;

      if (activeLegendFilter === 'UNESCO Sites') {
        return m.category === 'UNESCO Sites' || m.unescoStatus === true;
      }

      if (activeLegendFilter === 'Caves') {
        return m.category === 'Caves';
      }

      return m.category === activeLegendFilter;
    });
  }, [monuments, activeLegendFilter]);

  // Determine category color & styling
  const getMarkerCategoryInfo = useCallback((m) => {
    if (m.category === 'Caves') return MARKER_CATEGORIES.Caves;
    if (m.category === 'Forts') return MARKER_CATEGORIES.Forts;
    if (m.category === 'Temples') return MARKER_CATEGORIES.Temples;
    if (m.category === 'Palaces') return MARKER_CATEGORIES.Palaces;
    if (m.category === 'UNESCO Sites' || m.unescoStatus) return MARKER_CATEGORIES['UNESCO Sites'];
    return MARKER_CATEGORIES.Temples;
  }, []);

  // Generate circular glowing SVG pin for Google Maps
  const createMarkerIcon = useCallback((color, isSelected = false) => {
    if (!window.google?.maps?.Size || !window.google?.maps?.Point) {
      return undefined;
    }

    const size = isSelected ? 30 : 22;
    const center = size / 2;
    const radius = isSelected ? 11 : 8;

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="1" stdDeviation="${isSelected ? 4 : 2}" flood-color="${color}" flood-opacity="0.9"/>
          </filter>
        </defs>
        <circle cx="${center}" cy="${center}" r="${radius}" fill="${color}" stroke="#FFFFFF" stroke-width="2.5" filter="url(#glow)"/>
        <circle cx="${center}" cy="${center}" r="${isSelected ? 4.5 : 3}" fill="#FFFFFF"/>
      </svg>
    `;

    return {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
      scaledSize: new window.google.maps.Size(size, size),
      anchor: new window.google.maps.Point(center, center),
    };
  }, []);

  // 1. Initialize Google Maps with error listeners
  useEffect(() => {
    if (!isKeyConfigured) return;
    if (!mapContainerRef.current) return;

    let isMounted = true;
    setIsLoadingApi(true);

    // Listen to Google Maps auth failure events (invalid key, unbilled project, unauthorized domain)
    window.gm_authFailure = () => {
      if (isMounted) {
        setApiError(
          'Google Maps API authentication failed: The provided API key is invalid, lacks Maps JavaScript API permissions, or the Google Cloud project requires billing.'
        );
        setIsMapLoaded(false);
        setIsLoadingApi(false);
      }
    };

    loadGoogleMapsScript(API_KEY)
      .then((google) => {
        if (!isMounted || !mapContainerRef.current) return;

        // Verify google.maps.Map constructor exists
        if (!google?.maps?.Map) {
          throw new Error('Google Maps API loaded but Map constructor was not found.');
        }

        // Initialize Google Map in HYBRID satellite mode with geographical terrain labels
        const map = new google.maps.Map(mapContainerRef.current, {
          center: INITIAL_CENTER,
          zoom: INITIAL_ZOOM,
          minZoom: 4,
          maxZoom: 19,
          mapTypeId: 'hybrid', // Google Maps Hybrid: Satellite imagery + roads & labels
          disableDefaultUI: true, // Custom controls matching theme
          gestureHandling: 'greedy',
          tilt: 0,
          backgroundColor: '#050D18',
        });

        // Initialize reusable single InfoWindow
        const infoWindow = new google.maps.InfoWindow({
          maxWidth: 250,
          disableAutoPan: false,
        });

        mapInstanceRef.current = map;
        infoWindowRef.current = infoWindow;
        setIsMapLoaded(true);
        setIsLoadingApi(false);
        setApiError(null);
      })
      .catch((err) => {
        if (isMounted) {
          console.error('[Google Maps Loader Error]:', err);
          setApiError(err.message || 'Failed to load Google Maps JavaScript API.');
          setIsMapLoaded(false);
          setIsLoadingApi(false);
        }
      });

    return () => {
      isMounted = false;
      if (infoWindowRef.current) {
        infoWindowRef.current.close();
      }
    };
  }, [API_KEY, isKeyConfigured]);

  // 2. Render Markers onto the Google Map
  useEffect(() => {
    if (!isMapLoaded || !window.google?.maps || !mapInstanceRef.current) return;

    const map = mapInstanceRef.current;
    const infoWindow = infoWindowRef.current;

    // Clear old markers
    Object.values(markersRef.current).forEach((marker) => {
      if (marker && marker.setMap) marker.setMap(null);
    });
    markersRef.current = {};

    filteredMonuments.forEach((monument) => {
      const { lat, lng } = monument.coordinates;
      const catInfo = getMarkerCategoryInfo(monument);
      const isSelected =
        selectedMonument &&
        (selectedMonument._id === monument._id || selectedMonument.slug === monument.slug);

      const icon = createMarkerIcon(catInfo.color, isSelected);

      const marker = new window.google.maps.Marker({
        position: { lat, lng },
        map,
        title: monument.name,
        icon: icon,
        zIndex: isSelected ? 1000 : 100,
        optimized: true,
      });

      const thumb = getMonumentDisplayImage(monument);

      const contentString = `
        <div style="
          width: 230px;
          background: #050D18;
          color: #ffffff;
          border-radius: 14px;
          overflow: hidden;
          font-family: system-ui, -apple-system, sans-serif;
          border: 1px solid rgba(245, 185, 66, 0.4);
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.8);
          text-align: left;
        ">
          <!-- Thumbnail Image -->
          <div style="height: 105px; width: 100%; position: relative; overflow: hidden; background: #000;">
            <img
              src="${thumb}"
              style="width: 100%; height: 100%; object-fit: cover; filter: brightness(0.95);"
              onerror="this.src='${getRelevantFallback(monument.category)}'"
            />
            <div style="position: absolute; inset: 0; background: linear-gradient(to top, #050D18 0%, transparent 65%);"></div>
            <!-- Category Badge -->
            <div style="
              position: absolute;
              top: 8px;
              left: 8px;
              background: ${catInfo.color};
              color: #ffffff;
              font-size: 10px;
              font-weight: 800;
              padding: 2px 7px;
              border-radius: 9999px;
              text-transform: uppercase;
              box-shadow: 0 2px 6px rgba(0,0,0,0.6);
            ">
              ${monument.category}
            </div>
            ${
              monument.unescoStatus && monument.category !== 'UNESCO Sites'
                ? `
              <div style="
                position: absolute;
                top: 8px;
                right: 8px;
                background: #A855F7;
                color: #ffffff;
                font-size: 9px;
                font-weight: 700;
                padding: 2px 6px;
                border-radius: 9999px;
              ">
                UNESCO
              </div>
            `
                : ''
            }
          </div>

          <!-- Content Body -->
          <div style="padding: 10px 12px 12px 12px;">
            <h4 style="margin: 0; font-size: 13.5px; font-weight: 800; color: #ffffff; font-family: Georgia, serif; line-height: 1.3;">
              ${monument.name}
            </h4>
            <div style="display: flex; align-items: center; gap: 4px; color: #94A3B8; font-size: 11px; margin-top: 3px;">
              <span>📍 ${monument.city}, ${monument.state}</span>
            </div>
            <p style="
              margin: 6px 0 0 0;
              color: #CBD5E1;
              font-size: 10.5px;
              line-height: 1.4;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
            ">
              ${monument.description || 'Historic monument of Bharat.'}
            </p>

            <!-- Bottom Bar: Rating & Explore Details Button -->
            <div style="
              margin-top: 10px;
              padding-top: 8px;
              border-top: 1px solid rgba(255, 255, 255, 0.1);
              display: flex;
              align-items: center;
              justify-content: space-between;
            ">
              <span style="color: #F5B942; font-size: 11px; font-weight: 800;">
                ★ ${monument.rating || 4.8}
              </span>
              <button
                id="gmap-explore-btn-${monument.slug || monument._id}"
                style="
                  background: linear-gradient(to right, #F5B942, #E9A52D);
                  color: #050D18;
                  border: none;
                  border-radius: 8px;
                  padding: 4px 10px;
                  font-size: 11px;
                  font-weight: 800;
                  cursor: pointer;
                  display: flex;
                  align-items: center;
                  gap: 3px;
                "
              >
                <span>Explore Details</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      `;

      marker.addListener('click', () => {
        if (infoWindow) {
          infoWindow.setContent(contentString);
          infoWindow.open(map, marker);

          window.google.maps.event.addListenerOnce(infoWindow, 'domready', () => {
            const btn = document.getElementById(`gmap-explore-btn-${monument.slug || monument._id}`);
            if (btn && onSelectMonument) {
              btn.onclick = () => {
                onSelectMonument(monument);
              };
            }
          });
        }
      });

      const mKey = monument.slug || monument._id;
      if (mKey) {
        markersRef.current[mKey] = marker;
      }
    });
  }, [filteredMonuments, isMapLoaded, getMarkerCategoryInfo, createMarkerIcon, onSelectMonument, selectedMonument]);

  // 3. Pan and zoom when selectedMonument changes
  useEffect(() => {
    if (!isMapLoaded || !mapInstanceRef.current || !selectedMonument?.coordinates) return;

    const { lat, lng } = selectedMonument.coordinates;
    if (typeof lat !== 'number' || typeof lng !== 'number') return;

    const map = mapInstanceRef.current;
    map.panTo({ lat, lng });
    map.setZoom(10);

    const mKey = selectedMonument.slug || selectedMonument._id;
    const marker = markersRef.current[mKey];
    if (marker && infoWindowRef.current) {
      window.google.maps.event.trigger(marker, 'click');
    }
  }, [selectedMonument, isMapLoaded]);

  // Map Controls: Map Type Switching (Hybrid, Satellite, Terrain)
  const handleChangeMapType = (type) => {
    setMapType(type);
    if (mapInstanceRef.current && window.google?.maps) {
      mapInstanceRef.current.setMapTypeId(type);
    }
  };

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setZoom(mapInstanceRef.current.getZoom() + 1);
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setZoom(mapInstanceRef.current.getZoom() - 1);
    }
  };

  const handleReset = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setCenter(INITIAL_CENTER);
      mapInstanceRef.current.setZoom(INITIAL_ZOOM);
      mapInstanceRef.current.setMapTypeId('hybrid');
      setMapType('hybrid');
      if (infoWindowRef.current) {
        infoWindowRef.current.close();
      }
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
    setTimeout(() => {
      if (mapInstanceRef.current && window.google?.maps) {
        window.google.maps.event.trigger(mapInstanceRef.current, 'resize');
      }
    }, 250);
  };

  return (
    <div
      className={`rounded-2xl bg-[#061522] border border-[#F5B942]/30 overflow-hidden shadow-2xl flex flex-col text-left transition-all duration-300 ${
        isFullscreen
          ? 'fixed inset-4 sm:inset-6 z-50 h-[calc(100vh-2rem)] sm:h-[calc(100vh-3rem)] shadow-[0_0_60px_rgba(0,0,0,0.95)]'
          : 'h-[440px] sm:h-[480px] w-full'
      }`}
    >
      {/* 1. Map Header */}
      <div className="p-3.5 sm:p-4 bg-gradient-to-r from-[#050D18] via-[#07172b] to-[#050D18] border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#F5B942]/15 border border-[#F5B942]/40 text-[#F5B942] flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-serif font-bold text-white tracking-tight truncate">
              Interactive Map
            </h3>
            <p className="text-[10px] text-gray-400 truncate">
              Google Satellite Hybrid view • Explore {monuments.length || 27}+ monuments
            </p>
          </div>
        </div>

        {/* Header Right Action: View Full Map → */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#F5B942]/15 border border-white/10 hover:border-[#F5B942]/40 text-gray-300 hover:text-[#F5B942] text-xs font-semibold transition-all cursor-pointer"
          >
            <span>{isFullscreen ? 'Exit Full Map' : 'View Full Map'}</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* 2. Map Canvas or Setup Notice */}
      <div className="relative flex-1 w-full h-full min-h-[260px] bg-[#050D18]">
        {/* Google Maps DOM container - always mounted when key configured so map can initialize */}
        {isKeyConfigured && !apiError ? (
          <>
            <div
              ref={mapContainerRef}
              className="w-full h-full min-h-[380px]"
              style={{ minHeight: '380px', width: '100%', height: '100%', backgroundColor: '#050D18' }}
            />

            {/* Satellite / Hybrid / Terrain View Type Switcher (Top Left) */}
            <div className="absolute top-3 left-3 z-20 flex items-center p-0.5 rounded-xl bg-[#050D18]/90 backdrop-blur-md border border-white/15 shadow-xl text-[10px] font-semibold text-gray-300">
              <button
                type="button"
                onClick={() => handleChangeMapType('hybrid')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  mapType === 'hybrid'
                    ? 'bg-[#F5B942] text-[#050D18] font-bold shadow-sm'
                    : 'hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Hybrid</span>
              </button>
              <button
                type="button"
                onClick={() => handleChangeMapType('satellite')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  mapType === 'satellite'
                    ? 'bg-[#F5B942] text-[#050D18] font-bold shadow-sm'
                    : 'hover:text-white'
                }`}
              >
                <Globe2 className="w-3 h-3" />
                <span>Satellite</span>
              </button>
              <button
                type="button"
                onClick={() => handleChangeMapType('terrain')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  mapType === 'terrain'
                    ? 'bg-[#F5B942] text-[#050D18] font-bold shadow-sm'
                    : 'hover:text-white'
                }`}
              >
                <Mountain className="w-3 h-3" />
                <span>Terrain</span>
              </button>
            </div>

            {/* Map Action Floating Toolbar (Top Right) */}
            <div className="absolute top-3 right-3 z-20 flex flex-col items-center bg-[#050D18]/90 backdrop-blur-md border border-white/15 rounded-xl p-1 shadow-xl space-y-1">
              <button
                type="button"
                onClick={handleZoomIn}
                title="Zoom In"
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-200 hover:text-[#F5B942] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <div className="h-[1px] bg-white/10 w-full" />
              <button
                type="button"
                onClick={handleZoomOut}
                title="Zoom Out"
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-200 hover:text-[#F5B942] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <div className="h-[1px] bg-white/10 w-full" />
              <button
                type="button"
                onClick={handleReset}
                title="Reset to whole India (Hybrid)"
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-200 hover:text-[#F5B942] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Floating Interactive Legend & Category Filter (Bottom) */}
            <div className="absolute bottom-3 left-3 right-3 z-20 p-2.5 sm:p-3 rounded-xl bg-[#050D18]/90 backdrop-blur-md border border-white/15 shadow-2xl text-[11px] text-gray-200">
              <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-white/10">
                <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-[#F5B942] font-mono">
                  <Sparkles className="w-3 h-3" />
                  <span>Map Legend & Filter</span>
                </div>
                <div className="text-[10px] text-gray-400 font-mono">
                  Showing {filteredMonuments.length} locations
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {/* Show All */}
                <button
                  type="button"
                  onClick={() => setActiveLegendFilter('All')}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                    activeLegendFilter === 'All'
                      ? 'bg-white text-[#050D18] shadow-sm'
                      : 'bg-white/5 hover:bg-white/10 text-gray-300'
                  }`}
                >
                  All
                </button>

                {/* Individual Categories: Forts, Temples, Palaces, UNESCO Sites, Caves */}
                {Object.entries(MARKER_CATEGORIES).map(([catKey, cat]) => {
                  const isActive = activeLegendFilter === catKey;
                  return (
                    <button
                      key={catKey}
                      type="button"
                      onClick={() => setActiveLegendFilter(isActive ? 'All' : catKey)}
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-white/20 border-white text-white font-bold shadow-sm'
                          : 'bg-white/[0.04] border-transparent hover:border-white/20 text-gray-300'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                        style={{
                          backgroundColor: cat.color,
                          boxShadow: `0 0 6px ${cat.glowColor}`,
                        }}
                      />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          /* Clear Configuration Card for Missing or Invalid Google Maps Key */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-4 bg-gradient-to-b from-[#061522] to-[#050D18]">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[#F5B942] flex items-center justify-center shadow-lg">
              {apiError ? <AlertTriangle className="w-7 h-7 text-amber-400" /> : <KeyRound className="w-7 h-7" />}
            </div>

            <div className="space-y-1.5 max-w-sm">
              <h4 className="text-base font-serif font-bold text-white tracking-tight">
                {apiError ? 'Google Maps Authentication Issue' : 'Google Maps API Key Required'}
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {apiError ||
                  'To render Google Satellite hybrid terrain imagery and interact with heritage markers, please add your Google Maps API key.'}
              </p>
            </div>

            {/* Instruction Steps */}
            <div className="w-full max-w-md p-3.5 rounded-xl bg-black/40 border border-white/10 text-left font-mono text-[11px] text-gray-300 space-y-1.5">
              <div className="text-[#F5B942] font-bold">Google Maps configuration steps:</div>
              <div className="text-gray-400">1. Open <span className="text-white">.env</span> in your project root.</div>
              <div className="text-emerald-400">VITE_GOOGLE_MAPS_API_KEY=AIzaSy...YourActualApiKey</div>
              <div className="text-gray-400">2. Enable <span className="text-white">Maps JavaScript API</span> in Google Cloud Console.</div>
              <div className="text-gray-400">3. Ensure billing is enabled for your Google Cloud project.</div>
              <div className="text-gray-400">4. Restart the Vite dev server to apply.</div>
            </div>

            {/* Jump to Cards Button */}
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('monument-cards-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5B942] to-amber-500 text-[#050D18] font-bold text-xs shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              Explore All {monuments.length || 40}+ Monuments Below ↓
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveIndiaMap;
