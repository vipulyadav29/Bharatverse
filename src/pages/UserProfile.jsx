import React, { useState, useEffect, useCallback } from 'react';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import ProfilePhotoModal from '../components/dashboard/ProfilePhotoModal';
import ProfileHero from '../components/profile/ProfileHero';
import ProfileNavTabs from '../components/profile/ProfileNavTabs';
import ProfileStatsCards from '../components/profile/ProfileStatsCards';
import AboutMeCard from '../components/profile/AboutMeCard';
import MyBadgesCard from '../components/profile/MyBadgesCard';
import MyRecentActivityCard from '../components/profile/MyRecentActivityCard';
import MyLearningJourneyCard from '../components/profile/MyLearningJourneyCard';
import SavedItemsTab from '../components/profile/SavedItemsTab';
import AccountSettingsPanel from '../components/profile/AccountSettingsPanel';
import EditProfileModal from '../components/profile/EditProfileModal';
import profileApi from '../services/profileApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getStoredUser } from '../services/dashboardApi';
import { Loader2, AlertCircle, Sparkles } from 'lucide-react';

const UserProfile = () => {
  const { isHindi } = useLanguage();
  const { user: authUser, updateUser, refreshUser } = useAuth();
  const [user, setUser] = useState(authUser || getStoredUser());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState('overview');

  // Loaded user data from MongoDB
  const [statistics, setStatistics] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [activities, setActivities] = useState([]);
  const [learningModules, setLearningModules] = useState([]);
  const [savedItems, setSavedItems] = useState([]);

  // Loading & Feedback
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync authUser
  useEffect(() => {
    if (authUser) setUser(authUser);
  }, [authUser]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Main data loader
  const loadProfileData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [profRes, statsRes, achRes, actRes, learnRes, savedRes] = await Promise.all([
        profileApi.getMyProfile().catch(() => ({ user: null })),
        profileApi.getStatistics().catch(() => ({ statistics: null })),
        profileApi.getAchievements().catch(() => ({ achievements: [] })),
        profileApi.getActivity().catch(() => ({ activities: [] })),
        profileApi.getLearningProgress().catch(() => ({ modules: [] })),
        profileApi.getSavedItems().catch(() => ({ savedItems: [] })),
      ]);

      if (profRes?.user) {
        setUser(profRes.user);
        updateUser(profRes.user);
      }
      if (statsRes?.statistics) setStatistics(statsRes.statistics);
      if (achRes?.achievements) setAchievements(achRes.achievements);
      if (actRes?.activities) setActivities(actRes.activities);
      if (learnRes?.modules) setLearningModules(learnRes.modules);
      if (savedRes?.savedItems) setSavedItems(savedRes.savedItems);
    } catch (err) {
      console.error('[Profile Data Load Error]:', err);
      setError(isHindi ? 'सर्वर से प्रोफ़ाइल विवरण लोड करने में विफल।' : 'Failed to load profile details from server.');
    } finally {
      setLoading(false);
    }
  }, [updateUser, isHindi]);

  useEffect(() => {
    loadProfileData();

    const handleBackendRestored = () => {
      loadProfileData();
    };
    window.addEventListener('bharatverse_backend_restored', handleBackendRestored);
    return () => {
      window.removeEventListener('bharatverse_backend_restored', handleBackendRestored);
    };
  }, [loadProfileData]);

  // Handle Profile Update
  const handleUpdateProfile = async (profileData) => {
    const res = await profileApi.updateProfile(profileData);
    if (res?.user) {
      setUser(res.user);
      updateUser(res.user);
      refreshUser();
      showToast(isHindi ? 'प्रोफ़ाइल सफलतापूर्वक अपडेट की गई!' : 'Profile updated successfully!');
    }
  };

  // Handle Password Change
  const handleChangePassword = async (passData) => {
    await profileApi.changePassword(passData);
    showToast(isHindi ? 'पासवर्ड सुरक्षित रूप से बदला गया!' : 'Password changed securely!');
  };

  // Handle Settings Update
  const handleUpdateSettings = async (settingsData) => {
    const res = await profileApi.updateSettings(settingsData);
    if (res?.settings) {
      showToast(isHindi ? 'सेटिंग्स डेटाबेस में सहेजी गईं!' : 'Settings saved to database!');
      refreshUser();
    }
  };

  // Handle Photo Upload
  const handleUploadPhoto = async (file) => {
    try {
      const res = await profileApi.uploadPhoto(file);
      if (res?.user) {
        setUser(res.user);
        updateUser(res.user);
        refreshUser();
        showToast(isHindi ? 'भारतवर्ष में प्रोफ़ाइल फ़ोटो अपडेट की गई!' : 'Profile photo updated everywhere in BharatVerse!');
      }
    } catch (err) {
      showToast(err.message || (isHindi ? 'फ़ोटो अपलोड करने में विफल' : 'Failed to upload photo'));
    }
  };

  // Handle Photo Removal
  const handleRemovePhoto = async () => {
    try {
      const res = await profileApi.removePhoto();
      if (res?.user) {
        setUser(res.user);
        updateUser(res.user);
        refreshUser();
        showToast(isHindi ? 'प्रोफ़ाइल फ़ोटो हटा दी गई।' : 'Profile photo removed.');
      }
    } catch (err) {
      showToast(err.message || (isHindi ? 'फ़ोटो हटाने में विफल' : 'Failed to remove photo'));
    }
  };

  // Handle Remove Saved Item
  const handleRemoveSavedItem = async (itemId) => {
    try {
      await profileApi.removeSavedItem(itemId);
      setSavedItems((prev) => prev.filter((it) => it._id !== itemId));
      showToast(isHindi ? 'वस्तु सहेजे गए संग्रह से हटा दी गई।' : 'Item removed from saved collection.');
    } catch (err) {
      showToast(err.message || (isHindi ? 'सहेजी गई वस्तु हटाने में विफल' : 'Failed to remove saved item'));
    }
  };

  return (
    <div className="min-h-screen bg-[#040D1A] text-white flex flex-col font-sans selection:bg-[#F5B942]/30 selection:text-[#F5B942]">
      {/* Dynamic Global Authenticated Navbar */}
      <DashboardNavbar
        user={user}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onEditPhoto={() => setPhotoModalOpen(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar (Profile item 8 is active) */}
        <DashboardSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 scrollbar-thin">
          {/* Toast Notification Banner */}
          {toastMessage && (
            <div className="fixed top-20 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#0A2239] border border-[#F5B942] text-white shadow-2xl animate-in slide-in-from-top-4 duration-300">
              <Sparkles className="w-4 h-4 text-[#F5B942] shrink-0" />
              <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
            </div>
          )}

          {/* Loading or Error State */}
          {loading ? (
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-10 h-10 text-[#F5B942] animate-spin" />
              <p className="text-sm text-gray-300 font-serif">
                {isHindi ? 'आपके भारतवर्ष विद्वान क्रेडेंशियल प्राप्त किए जा रहे हैं...' : 'Retrieving your BharatVerse scholar credentials...'}
              </p>
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-500/40 bg-red-950/20 p-6 text-center space-y-3 max-w-lg mx-auto">
              <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">
                {isHindi ? 'प्रोफ़ाइल लोड त्रुटि' : 'Profile Load Error'}
              </h3>
              <p className="text-xs text-gray-300">{error}</p>
              <button
                type="button"
                onClick={loadProfileData}
                className="px-4 py-2 rounded-xl bg-[#F5B942] text-black text-xs font-bold"
              >
                {isHindi ? 'पुनः प्रयास करें' : 'Retry'}
              </button>
            </div>
          ) : (
            <>
              {/* Profile Hero Section */}
              <ProfileHero
                user={user}
                onEditPhoto={() => setPhotoModalOpen(true)}
                onEditProfile={() => setEditProfileOpen(true)}
              />

              {/* Navigation Tabs */}
              <ProfileNavTabs
                activeTab={activeTab}
                onSelectTab={setActiveTab}
              />

              {/* Dynamic Tab Body */}
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  {/* User Statistics 5 Cards */}
                  <ProfileStatsCards statistics={statistics} />

                  {/* Two-Column Overview Layout: Center Left 65% & Right 35% Settings Panel */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                    <div className="xl:col-span-8 space-y-8">
                      <AboutMeCard
                        user={user}
                        onEdit={() => setEditProfileOpen(true)}
                      />

                      <MyBadgesCard
                        achievements={achievements}
                        onViewAll={() => setActiveTab('achievements')}
                      />

                      <MyLearningJourneyCard
                        modules={learningModules}
                      />

                      <MyRecentActivityCard
                        activities={activities}
                      />
                    </div>

                    {/* Right-Side Account Management Quick Panel */}
                    <div className="xl:col-span-4 w-full min-w-0 max-w-full">
                      <AccountSettingsPanel
                        user={user}
                        onUpdateProfile={handleUpdateProfile}
                        onChangePassword={handleChangePassword}
                        onUpdateSettings={handleUpdateSettings}
                        onUploadPhoto={handleUploadPhoto}
                        onRemovePhoto={handleRemovePhoto}
                        loading={loading}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="space-y-6">
                  <MyBadgesCard achievements={achievements} />
                </div>
              )}

              {activeTab === 'learning' && (
                <div className="space-y-6">
                  <MyLearningJourneyCard modules={learningModules} />
                  <MyRecentActivityCard activities={activities} />
                </div>
              )}

              {activeTab === 'saved' && (
                <div className="space-y-6">
                  <SavedItemsTab
                    savedItems={savedItems}
                    onRemoveItem={handleRemoveSavedItem}
                  />
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="max-w-3xl mx-auto space-y-6 w-full min-w-0 max-w-full">
                  <AccountSettingsPanel
                    user={user}
                    onUpdateProfile={handleUpdateProfile}
                    onChangePassword={handleChangePassword}
                    onUpdateSettings={handleUpdateSettings}
                    onUploadPhoto={handleUploadPhoto}
                    onRemovePhoto={handleRemovePhoto}
                    loading={loading}
                  />
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Edit Profile Quick Modal */}
      <EditProfileModal
        isOpen={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
        user={user}
        onSave={handleUpdateProfile}
      />

      {/* Profile Photo Modal */}
      <ProfilePhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        user={user}
        onPhotoUpdated={(updatedUser) => {
          updateUser(updatedUser);
          setUser(updatedUser);
          refreshUser();
          showToast(isHindi ? 'प्रोफ़ाइल फ़ोटो सफलतापूर्वक अपडेट की गई!' : 'Profile photo updated successfully!');
        }}
      />
    </div>
  );
};

export default UserProfile;
