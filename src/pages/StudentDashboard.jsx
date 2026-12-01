import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import WelcomeBanner from '../components/dashboard/WelcomeBanner';
import StatsCards from '../components/dashboard/StatsCards';
import LearningModules from '../components/dashboard/LearningModules';
import ContinueLearning from '../components/dashboard/ContinueLearning';
import CategoryProgress from '../components/dashboard/CategoryProgress';
import RecentActivity from '../components/dashboard/RecentActivity';
import AchievementSection from '../components/dashboard/AchievementSection';
import Leaderboard from '../components/dashboard/Leaderboard';
import ProfilePhotoModal from '../components/dashboard/ProfilePhotoModal';
import dashboardApi, { getStoredUser } from '../services/dashboardApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Loader2, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();
  const { user: authUser, updateUser } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [actionNotice, setActionNotice] = useState(null);

  // Real MongoDB dynamic states
  const [user, setUser] = useState(authUser || getStoredUser());
  const [overview, setOverview] = useState(null);
  const [stats, setStats] = useState(null);
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState(null);
  const [activities, setActivities] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);

    try {
      // Parallel fetch of all authenticated dashboard endpoints from MongoDB
      const [overRes, contRes, progRes, actRes, achRes, leadRes] = await Promise.all([
        dashboardApi.getOverview(),
        dashboardApi.getContinueLearning(),
        dashboardApi.getProgress(),
        dashboardApi.getActivity(),
        dashboardApi.getAchievements(),
        dashboardApi.getLeaderboard(),
      ]);

      if (overRes?.data?.user || overRes?.user) {
        const u = overRes.data?.user || overRes.user;
        setUser(u);
        updateUser(u);
      }
      if (overRes?.data) setOverview(overRes.data);
      if (overRes?.stats) setStats(overRes.stats);
      if (contRes?.courses) setCourses(contRes.courses);
      if (progRes) setProgress(progRes);
      if (actRes?.activities) setActivities(actRes.activities);
      if (achRes?.achievements) setAchievements(achRes.achievements);
      if (leadRes?.leaderboard) setLeaderboard(leadRes.leaderboard);
    } catch (err) {
      console.error('[Dashboard Load Error]:', err);
      if (err.status === 401) {
        navigate('/login', { state: { error: isHindi ? 'सत्र समाप्त हो गया। कृपया पुनः लॉग इन करें।' : 'Session expired. Please log in again.' } });
        return;
      }
      setError(err.message || (isHindi ? 'भारतवर्ष बैकएंड सर्वर से कनेक्ट करने में असमर्थ।' : 'Unable to connect to the BharatVerse backend server.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();

    const handleBackendRestored = () => {
      console.log('[StudentDashboard] Backend restored. Reloading dashboard data...');
      loadDashboardData();
    };

    window.addEventListener('bharatverse_backend_restored', handleBackendRestored);
    return () => {
      window.removeEventListener('bharatverse_backend_restored', handleBackendRestored);
    };
  }, []);

  // Sync state if authUser in context changes (e.g. after photo upload)
  useEffect(() => {
    if (authUser) {
      setUser(authUser);
    }
  }, [authUser]);

  // Handle lesson interactive completion
  const handleLessonCompleted = async (courseSlug) => {
    try {
      const res = await dashboardApi.completeLesson(courseSlug);
      setActionNotice(res.message || (isHindi ? 'पाठ सफलतापूर्वक पूरा हुआ!' : 'Lesson completed successfully!'));
      setTimeout(() => setActionNotice(null), 4000);
      // Reload stats and activities dynamically
      await loadDashboardData();
    } catch (err) {
      console.error('Failed to complete lesson:', err);
    }
  };

  const handlePhotoUpdated = (updatedUser) => {
    setUser(updatedUser);
    updateUser(updatedUser);
    setActionNotice(isHindi ? 'प्रोफ़ाइल फ़ोटो सफलतापूर्वक अपडेट हुई!' : 'Profile photo successfully updated and synced with MongoDB!');
    setTimeout(() => setActionNotice(null), 4000);
  };

  return (
    <div className="min-h-screen w-full max-w-full bg-[#050D18] text-white flex flex-col selection:bg-[#F5B942]/30 selection:text-[#F5B942] overflow-x-hidden">
      {/* 1. Top Navigation Bar with dynamic user and photo modal trigger */}
      <DashboardNavbar
        user={user}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onEditPhoto={() => setPhotoModalOpen(true)}
      />

      {/* Main Content Area with Sidebar */}
      <div className="flex-1 flex w-full relative">
        {/* 2. Left Collapsible Sidebar */}
        <DashboardSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* 3. Dashboard Scrollable Content */}
        <main className="flex-1 w-full min-h-[calc(100vh-4rem)] p-3 sm:p-5 lg:p-6 xl:p-8 space-y-6 max-w-[1600px] mx-auto overflow-x-hidden">
          {actionNotice && (
            <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm flex items-center justify-between gap-3 animate-in fade-in duration-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{actionNotice}</span>
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs sm:text-sm flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <span>{error}</span>
              </div>
              <button
                onClick={loadDashboardData}
                className="py-1.5 px-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isHindi ? 'पुनः प्रयास करें' : 'Retry'}</span>
              </button>
            </div>
          )}

          {loading ? (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-8 h-8 text-[#F5B942] animate-spin" />
              <p className="font-serif-title text-sm font-semibold text-white tracking-wide">
                {isHindi ? 'भारतवर्ष से आपकी ऐतिहासिक यात्रा प्राप्त की जा रही है...' : 'Retrieving your historical journey from BharatVerse...'}
              </p>
            </div>
          ) : (
            <>
              {/* SECTION A: Dynamic Welcome Banner */}
              <WelcomeBanner
                user={user}
                stats={stats || overview}
                onEditPhoto={() => setPhotoModalOpen(true)}
              />

              {/* SECTION B: 4 Interactive Stats Cards */}
              <StatsCards stats={stats} overview={overview} />

              {/* SECTION C: 5 Learning Modules */}
              <LearningModules />

              {/* SECTION D: Continue Learning */}
              <ContinueLearning
                courses={courses}
                modules={progress?.modules}
                onLessonCompleted={handleLessonCompleted}
              />

              {/* SECTION E: Dynamic Category Progress & Recent Activities */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
                <CategoryProgress progress={progress} />
                <RecentActivity activities={activities} />
              </div>

              {/* SECTION F: Achievements & Leaderboard Side-by-Side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
                <AchievementSection achievements={achievements} />
                <Leaderboard
                  leaderboard={leaderboard}
                  loading={loading}
                  error={error}
                  onRetry={loadDashboardData}
                />
              </div>
            </>
          )}
        </main>
      </div>

      {/* Profile Photo Upload Modal */}
      <ProfilePhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        currentUser={user}
        onPhotoUpdated={handlePhotoUpdated}
      />
    </div>
  );
};

export default StudentDashboard;

