import React, { useState, useEffect, useCallback } from 'react';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import ProfilePhotoModal from '../components/dashboard/ProfilePhotoModal';
import BharatQuestHero from '../components/bharatquest/BharatQuestHero';
import QuestFilters from '../components/bharatquest/QuestFilters';
import FeaturedQuestCard from '../components/bharatquest/FeaturedQuestCard';
import QuestCategoriesGrid from '../components/bharatquest/QuestCategoriesGrid';
import RecommendedQuestsGrid from '../components/bharatquest/RecommendedQuestsGrid';
import AIQuestGuide from '../components/bharatquest/AIQuestGuide';
import YourProgressPanel from '../components/bharatquest/YourProgressPanel';
import GlobalLeaderboardPanel from '../components/bharatquest/GlobalLeaderboardPanel';
import questApi from '../services/questApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getTranslatedCategory } from '../utils/dynamicTranslations';
import { getStoredUser } from '../services/dashboardApi';
import { Loader2, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';

const BharatQuest = () => {
  const { user: authUser, updateUser } = useAuth();
  const { isHindi, t } = useLanguage();
  const [user, setUser] = useState(authUser || getStoredUser());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);

  // Filter states
  const [activeFilter, setActiveFilter] = useState('All Quests');
  const [selectedEra, setSelectedEra] = useState(null);

  // Data states from MongoDB
  const [featuredQuest, setFeaturedQuest] = useState(null);
  const [categories, setCategories] = useState([]);
  const [recommendedQuests, setRecommendedQuests] = useState([]);
  const [filteredQuests, setFilteredQuests] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [progress, setProgress] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionNotice, setActionNotice] = useState(null);

  // Keep local user in sync with AuthContext
  useEffect(() => {
    if (authUser) setUser(authUser);
  }, [authUser]);

  const showNotice = (msg) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 4000);
  };

  // Main data loader
  const loadPageData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [featRes, catRes, recRes, leadRes, progRes] = await Promise.all([
        questApi.getFeaturedQuest().catch(() => ({ data: null })),
        questApi.getCategories().catch(() => ({ data: [] })),
        questApi.getRecommendedQuests().catch(() => ({ data: [] })),
        questApi.getLeaderboard(10).catch(() => ({ leaderboard: [] })),
        questApi.getMyProgress().catch(() => ({ data: null })),
      ]);

      if (featRes?.data) setFeaturedQuest(featRes.data);
      if (catRes?.data) setCategories(catRes.data);
      if (recRes?.data) setRecommendedQuests(recRes.data);
      if (leadRes?.leaderboard) setLeaderboard(leadRes.leaderboard);
      if (progRes?.data) setProgress(progRes.data);
    } catch (err) {
      console.error('[BharatQuest Data Load Error]:', err);
      setError('Unable to load quest data from the server. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPageData();
  }, [loadPageData]);

  // Handle active filter or era selection change
  useEffect(() => {
    const fetchFiltered = async () => {
      // If default "All Quests" and no era selected, reset to recommended
      if (activeFilter === 'All Quests' && !selectedEra) {
        setFilteredQuests([]);
        return;
      }

      try {
        const params = {};
        if (activeFilter && activeFilter !== 'All Quests') {
          params.category = activeFilter;
        }
        if (selectedEra) {
          params.era = selectedEra;
        }
        const res = await questApi.getQuests(params);
        if (res?.data) {
          setFilteredQuests(res.data);
        }
      } catch (err) {
        console.warn('[Filter fetch error]:', err);
      }
    };

    fetchFiltered();
  }, [activeFilter, selectedEra]);

  const handleSelectFilter = (filterId) => {
    setActiveFilter(filterId);
    setSelectedEra(null); // Reset era if category changed
  };

  const handleSelectCategoryEra = (era) => {
    setSelectedEra(era);
    setActiveFilter('All Quests');
  };

  const questsToDisplay =
    (activeFilter !== 'All Quests' || selectedEra) && filteredQuests.length > 0
      ? filteredQuests
      : recommendedQuests;

  const displayTitle = selectedEra
    ? (isHindi ? `${getTranslatedCategory(selectedEra, true)} खोजें` : `${selectedEra} Quests`)
    : activeFilter !== 'All Quests'
    ? (isHindi ? `${getTranslatedCategory(activeFilter, true)} खोजें` : `${activeFilter} Quests`)
    : (isHindi ? 'अनुशंसित ऐतिहासिक खोजें' : 'Recommended Quests');

  const displaySubtitle = selectedEra
    ? (isHindi ? `${getTranslatedCategory(selectedEra, true)} की खोजें प्रदर्शित की जा रही हैं` : `Displaying quests from ${selectedEra}`)
    : activeFilter !== 'All Quests'
    ? (isHindi ? `${getTranslatedCategory(activeFilter, true)} की खोजें प्रदर्शित की जा रही हैं` : `Displaying ${activeFilter} quests`)
    : (isHindi ? 'शीर्ष अनुशंसित ऐतिहासिक खोजें' : 'Matching top quest recommendations');

  return (
    <div className="min-h-screen bg-[#050D18] text-white flex flex-col font-sans">
      {/* Top Navbar reusing global DashboardNavbar */}
      <DashboardNavbar
        user={user}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onEditPhoto={() => setPhotoModalOpen(true)}
      />

      {/* Main Body Layout */}
      <div className="flex flex-1 relative">
        {/* Left Sidebar reusing global DashboardSidebar */}
        <DashboardSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
          {/* Action Notification Toast */}
          {actionNotice && (
            <div className="fixed top-20 right-4 z-50 p-4 rounded-2xl bg-[#071829] border border-[#F5B942] text-white shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top duration-300">
              <CheckCircle2 className="w-5 h-5 text-[#F5B942] shrink-0" />
              <p className="text-sm font-semibold">{actionNotice}</p>
            </div>
          )}

          {/* Loading Indicator */}
          {loading ? (
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-10 h-10 text-[#F5B942] animate-spin" />
              <p className="text-gray-300 text-sm font-semibold tracking-wide">
                {isHindi
                  ? 'प्राचीन ताम्रपत्र और ऐतिहासिक खोज संग्रह खोले जा रहे हैं...'
                  : 'Unfolding ancient scrolls and quest archives...'}
              </p>
            </div>
          ) : error ? (
            <div className="p-8 rounded-3xl bg-red-950/30 border border-red-500/30 text-center space-y-4">
              <AlertCircle className="w-12 h-12 text-red-400 mx-auto" />
              <h2 className="text-xl font-bold text-white">
                {isHindi ? 'कनेक्शन त्रुटि' : 'Connection Error'}
              </h2>
              <p className="text-gray-300 text-sm max-w-md mx-auto">{error}</p>
              <button
                type="button"
                onClick={loadPageData}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-sm shadow hover:scale-105 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{isHindi ? 'पुनः प्रयास करें' : 'Retry Loading'}</span>
              </button>
            </div>
          ) : (
            <>
              {/* 1. Hero Banner */}
              <BharatQuestHero />

              {/* 2. Quest Category Filters */}
              <QuestFilters
                activeFilter={activeFilter}
                onSelectFilter={handleSelectFilter}
              />

              {/* 3. Desktop Two-Column Layout (~70% Left / ~30% Right) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Left Column (~70% width: 8 of 12 columns on large screens) */}
                <div className="lg:col-span-8 space-y-6 sm:space-y-8">
                  {/* Featured Quest Card */}
                  {featuredQuest && (
                    <FeaturedQuestCard quest={featuredQuest} />
                  )}

                  {/* Quest Categories Grid */}
                  <QuestCategoriesGrid
                    categories={categories}
                    activeEra={selectedEra}
                    onSelectCategory={handleSelectCategoryEra}
                  />

                  {/* Recommended / Filtered Quests Grid */}
                  <RecommendedQuestsGrid
                    quests={questsToDisplay}
                    title={displayTitle}
                    subtitle={displaySubtitle}
                  />
                </div>

                {/* Right Column (~30% width: 4 of 12 columns on large screens) */}
                <div className="lg:col-span-4 space-y-6">
                  {/* AI Quest Guide Assistant */}
                  <AIQuestGuide />

                  {/* User Progress Panel */}
                  <YourProgressPanel progress={progress} />

                  {/* Global Leaderboard Panel */}
                  <GlobalLeaderboardPanel leaderboard={leaderboard} />
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Profile Photo Modal */}
      <ProfilePhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        currentImage={user?.profileImage}
        onPhotoUpdated={(updatedUser) => {
          updateUser(updatedUser);
          setUser(updatedUser);
          showNotice('Profile photo successfully updated!');
        }}
      />
    </div>
  );
};

export default BharatQuest;
