import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import ProfilePhotoModal from '../components/dashboard/ProfilePhotoModal';
import ExploreBharatHero from '../components/explore-bharat/ExploreBharatHero';
import ExploreToolbar from '../components/explore-bharat/ExploreToolbar';
import MonumentCard from '../components/explore-bharat/MonumentCard';
import InteractiveIndiaMap from '../components/explore-bharat/InteractiveIndiaMap';
import PopularMonumentsPanel from '../components/explore-bharat/PopularMonumentsPanel';
import MonumentDetailModal from '../components/explore-bharat/MonumentDetailModal';
import ExplorationStatsBar from '../components/explore-bharat/ExplorationStatsBar';
import monumentsApi from '../services/monumentsApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getStoredUser } from '../services/dashboardApi';
import { HERITAGE_MONUMENTS_FALLBACK } from '../data/heritageLocationsData';
import { getMonumentDisplayImage } from '../utils/historicalImageMap';
import ErrorBoundary from '../components/common/ErrorBoundary';
import { Loader2, AlertCircle, RefreshCw, CheckCircle2, Landmark } from 'lucide-react';

const ExploreBharat = () => {
  const { id: routeMonumentId } = useParams();
  const navigate = useNavigate();
  const { user: authUser, updateUser } = useAuth();
  const { isHindi } = useLanguage();
  const [user, setUser] = useState(authUser || getStoredUser());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);

  // Filter & Search states
  const [activeCategory, setActiveCategory] = useState('All Monuments');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedPeriod, setSelectedPeriod] = useState('All Periods');
  const [selectedSort, setSelectedSort] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid');

  // Monuments & Map Data
  const [monuments, setMonuments] = useState([]);
  const [allMapMonuments, setAllMapMonuments] = useState([]);
  const [popularMonuments, setPopularMonuments] = useState([]);
  const [totalMonumentsCount, setTotalMonumentsCount] = useState(0);

  // Map & Modal interaction states
  const [focusedMapMonument, setFocusedMapMonument] = useState(null);
  const [selectedMonument, setSelectedMonument] = useState(null);
  const [nearbyMonuments, setNearbyMonuments] = useState([]);

  // Authenticated Exploration Data
  const [favouriteIds, setFavouriteIds] = useState(new Set());
  const [visitedIds, setVisitedIds] = useState(new Set());
  const [explorationStats, setExplorationStats] = useState(null);

  // Loading & Toast States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionNotice, setActionNotice] = useState(null);

  useEffect(() => {
    if (authUser) setUser(authUser);
  }, [authUser]);

  const showNotice = (msg) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 4000);
  };

  // Helper to merge backend monuments with the verified master dataset
  const mergeMonumentsWithFallback = useCallback((backendList = []) => {
    const map = new Map();
    HERITAGE_MONUMENTS_FALLBACK.forEach((item) => {
      const verifiedImg = getMonumentDisplayImage(item);
      map.set(item.slug, { ...item, _id: item.slug, images: [verifiedImg] });
    });
    backendList.forEach((item) => {
      if (item && (item.slug || item.name)) {
        const key = item.slug || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const existing = map.get(key) || {};
        const verifiedImg = getMonumentDisplayImage(item);
        map.set(key, { ...existing, ...item, images: [verifiedImg] });
      }
    });
    return Array.from(map.values());
  }, []);

  // Single source of truth for all map markers
  const allMarkersData = useMemo(() => {
    const base = allMapMonuments.length > 0 ? allMapMonuments : monuments;
    return mergeMonumentsWithFallback(base);
  }, [allMapMonuments, monuments, mergeMonumentsWithFallback]);

  // 1. Load User Exploration Data (Favourites, Visited, Stats)
  const loadExplorationData = useCallback(async () => {
    try {
      const expRes = await monumentsApi.getMyExploration().catch(() => null);
      if (expRes?.data) {
        const favs = new Set(
          (expRes.data.favouriteMonuments || []).map((m) => (m._id ? m._id.toString() : m.toString()))
        );
        const visits = new Set(
          (expRes.data.visitedMonuments || []).map((v) =>
            v.monumentId ? (v.monumentId._id ? v.monumentId._id.toString() : v.monumentId.toString()) : ''
          )
        );
        setFavouriteIds(favs);
        setVisitedIds(visits);
        setExplorationStats(expRes.data.stats);
      }
    } catch (err) {
      console.error('[ExploreBharat] Error loading user exploration:', err);
    }
  }, []);

  // 2. Fetch Monuments based on current search & filters
  const fetchFilteredMonuments = useCallback(async () => {
    try {
      const params = {
        category: activeCategory,
        search: searchQuery,
        state: selectedState,
        historicalPeriod: selectedPeriod,
        sort: selectedSort,
        limit: 60,
      };

      const res = await monumentsApi.getMonuments(params);
      if (res?.data && res.data.length > 0) {
        const validated = res.data.map((item) => ({
          ...item,
          images: [getMonumentDisplayImage(item)],
        }));
        setMonuments(validated);
        setTotalMonumentsCount(res.total || validated.length);
      } else {
        // Fallback filter over local data
        let local = mergeMonumentsWithFallback([]);
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          local = local.filter(
            (m) =>
              m.name.toLowerCase().includes(q) ||
              m.city.toLowerCase().includes(q) ||
              m.state.toLowerCase().includes(q) ||
              m.category.toLowerCase().includes(q)
          );
        }
        if (activeCategory && activeCategory !== 'All Monuments') {
          local = local.filter((m) => m.category === activeCategory);
        }
        if (selectedState && selectedState !== 'All States') {
          local = local.filter((m) => m.state === selectedState);
        }
        setMonuments(local);
        setTotalMonumentsCount(local.length);
      }
    } catch (_err) {
      // Local fallback on connection errors
      let local = mergeMonumentsWithFallback([]);
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        local = local.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.city.toLowerCase().includes(q) ||
            m.state.toLowerCase().includes(q)
        );
      }
      setMonuments(local);
      setTotalMonumentsCount(local.length);
    }
  }, [activeCategory, searchQuery, selectedState, selectedPeriod, selectedSort, mergeMonumentsWithFallback]);

  // 3. Initial Master Load (Monuments, Popular list, All Map coordinates, User Exploration)
  const loadMasterData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [monRes, popRes, allRes] = await Promise.all([
        monumentsApi.getMonuments({ limit: 60 }).catch(() => null),
        monumentsApi.getPopular().catch(() => ({ data: [] })),
        monumentsApi.getMonuments({ limit: 100 }).catch(() => ({ data: [] })),
      ]);

      if (monRes?.data && monRes.data.length > 0) {
        const validated = monRes.data.map((item) => ({
          ...item,
          images: [getMonumentDisplayImage(item)],
        }));
        setMonuments(validated);
        setTotalMonumentsCount(monRes.total || validated.length);
      } else {
        const fallbackList = mergeMonumentsWithFallback([]);
        setMonuments(fallbackList);
        setTotalMonumentsCount(fallbackList.length);
      }

      if (popRes?.data && popRes.data.length > 0) {
        setPopularMonuments(popRes.data.map((item) => ({
          ...item,
          images: [getMonumentDisplayImage(item)],
        })));
      } else {
        setPopularMonuments(HERITAGE_MONUMENTS_FALLBACK.slice(0, 5));
      }

      if (allRes?.data && allRes.data.length > 0) {
        setAllMapMonuments(allRes.data.map((item) => ({
          ...item,
          images: [getMonumentDisplayImage(item)],
        })));
      }

      await loadExplorationData();
    } catch (_err) {
      const fallbackList = mergeMonumentsWithFallback([]);
      setMonuments(fallbackList);
      setTotalMonumentsCount(fallbackList.length);
      setPopularMonuments(HERITAGE_MONUMENTS_FALLBACK.slice(0, 5));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMasterData();
  }, []);

  // Re-fetch monuments whenever filters change
  useEffect(() => {
    fetchFilteredMonuments();
  }, [fetchFilteredMonuments]);

  // Open monument detail if route id is present
  useEffect(() => {
    if (routeMonumentId && monuments.length > 0) {
      const found = monuments.find(
        (m) => m._id === routeMonumentId || m.slug === routeMonumentId.toLowerCase()
      );
      if (found) {
        handleOpenMonumentDetails(found);
      } else {
        monumentsApi.getById(routeMonumentId).then((res) => {
          if (res?.data) handleOpenMonumentDetails(res.data);
        }).catch(() => {});
      }
    }
  }, [routeMonumentId, monuments]);

  // Handle opening the full modal details
  const handleOpenMonumentDetails = async (monument) => {
    setSelectedMonument(monument);
    setFocusedMapMonument(monument);
    try {
      const res = await monumentsApi.getById(monument.slug || monument._id);
      if (res?.nearby) setNearbyMonuments(res.nearby);
    } catch (_err) {
      setNearbyMonuments([]);
    }
  };

  // Toggle Favourite
  const handleToggleFavourite = async (monument) => {
    const mId = monument._id ? monument._id.toString() : monument.toString();
    const isCurrentlyFav = favouriteIds.has(mId);

    try {
      if (isCurrentlyFav) {
        await monumentsApi.removeFavourite(mId);
        setFavouriteIds((prev) => {
          const next = new Set(prev);
          next.delete(mId);
          return next;
        });
        showNotice(`Removed ${monument.name} from saved favourites.`);
      } else {
        await monumentsApi.addFavourite(mId);
        setFavouriteIds((prev) => {
          const next = new Set(prev);
          next.add(mId);
          return next;
        });
        showNotice(`Added ${monument.name} to favourites!`);
      }
      await loadExplorationData();
    } catch (err) {
      console.error('Error toggling favourite:', err);
    }
  };

  // Mark as Visited
  const handleMarkVisited = async (monumentId, notes) => {
    try {
      const res = await monumentsApi.markVisited(monumentId, notes);
      if (res?.data) {
        setVisitedIds((prev) => new Set([...prev, monumentId.toString()]));
        if (res.data.stats) setExplorationStats(res.data.stats);
        showNotice('Recorded physical monument visit! +50 XP awarded.');
      }
    } catch (err) {
      console.error('Error marking visited:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#050D18] text-white flex flex-col font-sans selection:bg-[#F5B942] selection:text-[#050D18]">
      {/* 1. Global Authenticated Navbar */}
      <DashboardNavbar
        user={user}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onEditPhoto={() => setPhotoModalOpen(true)}
      />

      {/* Main Layout Area */}
      <div className="flex-1 flex w-full relative">
        {/* 2. Left Collapsible Sidebar with Explore Bharat active */}
        <DashboardSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* 3. Explore Bharat Scrollable Content */}
        <main className="flex-1 w-full min-h-[calc(100vh-4rem)] p-3 sm:p-5 lg:p-6 xl:p-8 space-y-6 sm:space-y-8 max-w-[1600px] mx-auto overflow-x-hidden">
          {/* Action Notification Banner */}
          {actionNotice && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-emerald-500/10 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm flex items-center justify-between gap-3 animate-in fade-in duration-200 shadow-lg">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="font-semibold">{actionNotice}</span>
              </div>
              <button
                onClick={() => setActionNotice(null)}
                className="text-xs text-emerald-300 hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs sm:text-sm flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <span>{error}</span>
              </div>
              <button
                onClick={loadMasterData}
                className="py-1.5 px-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isHindi ? 'पुनः प्रयास करें' : 'Retry'}</span>
              </button>
            </div>
          )}

          {loading ? (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-9 h-9 text-[#F5B942] animate-spin" />
              <p className="font-serif text-base font-semibold text-white tracking-wide">
                {isHindi ? 'भारत के पवित्र स्मारकों का मानचित्र तैयार किया जा रहा है...' : 'Charting the sacred monuments of Bharat...'}
              </p>
              <p className="text-xs text-gray-400">
                {isHindi ? 'धरोहर सूची और संवादात्मक मानचित्र लोड हो रहे हैं' : 'Loading catalog and interactive map'}
              </p>
            </div>
          ) : (
            <>
              {/* SECTION 1: Monuments Hero Banner with 7 Category Filters */}
              <ExploreBharatHero
                activeCategory={activeCategory}
                onSelectCategory={(cat) => setActiveCategory(cat)}
              />

              {/* SECTION 2: User Exploration Stats Bar (Dynamic from MongoDB) */}
              <ExplorationStatsBar stats={explorationStats} />

              {/* SECTION 3: Search & Filter Toolbar */}
              <ExploreToolbar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedState={selectedState}
                onStateChange={setSelectedState}
                selectedPeriod={selectedPeriod}
                onPeriodChange={setSelectedPeriod}
                selectedSort={selectedSort}
                onSortChange={setSelectedSort}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                totalResults={totalMonumentsCount}
              />

              {/* SECTION 4: Two-Column Layout */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* Left Area: Heritage Monument Cards */}
                <div id="monument-cards-grid" className="xl:col-span-8 order-2 xl:order-1 space-y-6">
                  {monuments.length === 0 ? (
                    <div className="p-12 rounded-2xl bg-[#061522] border border-white/10 text-center space-y-3">
                      <Landmark className="w-10 h-10 text-gray-500 mx-auto" />
                      <h4 className="text-base font-bold text-white font-serif">
                        {isHindi ? 'फ़िल्टर के अनुसार कोई स्मारक नहीं मिला' : 'No Monuments Match Your Filters'}
                      </h4>
                      <p className="text-xs text-gray-400 max-w-sm mx-auto">
                        {isHindi
                          ? 'सभी ४०+ ऐतिहासिक स्मारकों को देखने के लिए राज्य, कालखंड या खोज शब्द रीसेट करें।'
                          : 'Try resetting state, period, or search query to browse all 40+ heritage landmarks.'}
                      </p>
                      <button
                        onClick={() => {
                          setActiveCategory('All Monuments');
                          setSearchQuery('');
                          setSelectedState('All States');
                          setSelectedPeriod('All Periods');
                        }}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs cursor-pointer"
                      >
                        {isHindi ? 'सभी फ़िल्टर रीसेट करें' : 'Reset All Filters'}
                      </button>
                    </div>
                  ) : (
                    <div
                      className={
                        viewMode === 'grid'
                          ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-5 sm:gap-6'
                          : 'space-y-4'
                      }
                    >
                      {monuments.map((m) => (
                        <MonumentCard
                          key={m.slug || m._id}
                          monument={m}
                          isFavourite={favouriteIds.has(m._id?.toString() || m.slug)}
                          isVisited={visitedIds.has(m._id?.toString() || m.slug)}
                          onToggleFavourite={handleToggleFavourite}
                          onSelectMonument={(monument) => {
                            setFocusedMapMonument(monument);
                            handleOpenMonumentDetails(monument);
                          }}
                          viewMode={viewMode}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Area (approx 32% width on XL, sticky on desktop, order-1 on mobile): Interactive Map & Popular Ranking */}
                <div className="xl:col-span-4 order-1 xl:order-2 space-y-6 xl:sticky xl:top-20 z-10">
                  {/* Interactive Leaflet India Map with Color-Coded Category Markers */}
                  <ErrorBoundary
                    title="Interactive Map Unavailable"
                    message="The satellite map encountered an issue while loading. You can still explore the heritage catalog and monument cards."
                    fallback={(mapErr, retryMap) => (
                      <div className="rounded-2xl bg-[#061522] border border-[#F5B942]/30 p-6 text-center space-y-3">
                        <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
                        <h4 className="text-sm font-bold text-white font-serif">Satellite Map Unavailable</h4>
                        <p className="text-xs text-gray-400 max-w-xs mx-auto">
                          {mapErr?.message || 'Failed to render Google Map. You can still browse all monument cards.'}
                        </p>
                        <button
                          type="button"
                          onClick={retryMap}
                          className="px-3.5 py-1.5 rounded-lg bg-[#F5B942]/20 hover:bg-[#F5B942]/30 text-[#F5B942] text-xs font-bold border border-[#F5B942]/30 cursor-pointer"
                        >
                          Retry Map
                        </button>
                      </div>
                    )}
                  >
                    <InteractiveIndiaMap
                      monuments={allMarkersData}
                      onSelectMonument={handleOpenMonumentDetails}
                      selectedMonument={focusedMapMonument}
                    />
                  </ErrorBoundary>

                  {/* Popular by Visitors Ranking Panel */}
                  <PopularMonumentsPanel
                    popularMonuments={popularMonuments}
                    onSelectMonument={(m) => {
                      setFocusedMapMonument(m);
                    }}
                    onViewAll={() => {
                      setSelectedSort('popularity');
                      const gridEl = document.getElementById('monument-cards-grid');
                      if (gridEl) {
                        gridEl.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  />
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Monument Detail Modal */}
      <MonumentDetailModal
        monument={selectedMonument}
        isOpen={Boolean(selectedMonument)}
        onClose={() => {
          setSelectedMonument(null);
          if (routeMonumentId) navigate('/explore-bharat');
        }}
        isFavourite={selectedMonument && favouriteIds.has(selectedMonument._id?.toString() || selectedMonument.slug)}
        isVisited={selectedMonument && visitedIds.has(selectedMonument._id?.toString() || selectedMonument.slug)}
        onToggleFavourite={handleToggleFavourite}
        onMarkVisited={handleMarkVisited}
        nearby={nearbyMonuments}
        onSelectMonument={handleOpenMonumentDetails}
      />

      {/* Profile Photo Upload Modal */}
      <ProfilePhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        onSuccess={(updatedUser) => {
          setUser(updatedUser);
          updateUser(updatedUser);
        }}
      />
    </div>
  );
};

const ExploreBharatWithErrorBoundary = (props) => (
  <ErrorBoundary
    title="Explore Bharat Unavailable"
    message="An unexpected error occurred while loading the Explore Bharat page. Please try reloading or check your connection."
  >
    <ExploreBharat {...props} />
  </ErrorBoundary>
);

export default ExploreBharatWithErrorBoundary;
