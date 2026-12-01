import React, { useState, useEffect, useCallback } from 'react';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import AchievementHero from '../components/achievements/AchievementHero';
import AchievementSummary from '../components/achievements/AchievementSummary';
import AchievementCategories from '../components/achievements/AchievementCategories';
import AchievementGrid from '../components/achievements/AchievementGrid';
import RecentUnlocks from '../components/achievements/RecentUnlocks';
import NextMilestone from '../components/achievements/NextMilestone';
import achievementApi from '../services/achievementApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getStoredUser } from '../services/dashboardApi';
import { Loader2, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';

const Achievements = () => {
  const { isHindi } = useLanguage();
  const { user: authUser, updateUser } = useAuth();
  const [user, setUser] = useState(authUser || getStoredUser());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Data states
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [recentUnlocks, setRecentUnlocks] = useState([]);
  const [milestone, setMilestone] = useState(null);

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Loading, Syncing & Error states
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(null);
  const [syncFeedback, setSyncFeedback] = useState(null); // { type: 'success' | 'error', message: string }

  // Sync authUser updates
  useEffect(() => {
    if (authUser) setUser(authUser);
  }, [authUser]);

  // Initial and full data load
  const loadAchievementsData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [sumRes, catRes, achRes, recRes, milRes] = await Promise.all([
        achievementApi.getSummary().catch((err) => {
          console.warn('[Achievements API] getSummary failed:', err.message);
          return null;
        }),
        achievementApi.getCategories().catch((err) => {
          console.warn('[Achievements API] getCategories failed:', err.message);
          return null;
        }),
        achievementApi.getAchievements().catch((err) => {
          console.warn('[Achievements API] getAchievements failed:', err.message);
          return null;
        }),
        achievementApi.getRecentUnlocks().catch((err) => {
          console.warn('[Achievements API] getRecentUnlocks failed:', err.message);
          return null;
        }),
        achievementApi.getNextMilestone().catch((err) => {
          console.warn('[Achievements API] getNextMilestone failed:', err.message);
          return null;
        }),
      ]);

      if (!sumRes && !achRes) {
        throw new Error(isHindi ? 'उपलब्धियां लोड करने में विफल। कृपया अपना कनेक्शन जांचें और पुनः प्रयास करें।' : 'Failed to load achievements. Please check your connection and try again.');
      }

      if (sumRes?.summary) {
        setSummary(sumRes.summary);
        if (sumRes.summary.user) {
          setUser((prev) => ({ ...prev, ...sumRes.summary.user }));
        }
      }
      if (catRes?.categories) setCategories(catRes.categories);
      if (achRes?.achievements) setAchievements(achRes.achievements);
      if (recRes?.recentUnlocks) setRecentUnlocks(recRes.recentUnlocks);
      if (milRes?.milestone !== undefined) setMilestone(milRes.milestone);
    } catch (err) {
      console.error('[Achievements Load Error]:', err);
      setError(
        err.message ||
        (isHindi
          ? 'उपलब्धियां लोड करने में विफल। कृपया अपना कनेक्शन जांचें और पुनः प्रयास करें।'
          : 'Failed to load achievements. Please check your connection and try again.')
      );
    } finally {
      setLoading(false);
    }
  }, [isHindi]);

  // Authoritative Synchronization when "Sync Achievements" button is clicked
  const handleSyncAchievements = async () => {
    setSyncing(true);
    setSyncFeedback(null);

    try {
      const res = await achievementApi.syncAchievements();

      if (res?.success) {
        if (res.summary) {
          setSummary(res.summary);
          if (res.summary.user) {
            setUser((prev) => ({ ...prev, ...res.summary.user }));
            if (updateUser) updateUser(res.summary.user);
          }
        }
        if (res.categories) setCategories(res.categories);
        if (res.achievements) setAchievements(res.achievements);
        if (res.recentUnlocks) setRecentUnlocks(res.recentUnlocks);
        if (res.milestone !== undefined) setMilestone(res.milestone);

        const newCount = res.newlyUnlockedCount || 0;
        const successMsg =
          newCount > 0
            ? isHindi
              ? `उपलब्धियां सिंक हो गईं! ${newCount} नया बैज अनलॉक हुआ!`
              : `Achievements synchronized! ${newCount} new achievement${newCount > 1 ? 's' : ''} unlocked!`
            : isHindi
            ? 'आपकी उपलब्धियां नवीनतम गतिविधि के साथ पूरी तरह अद्यतित हैं।'
            : 'Achievements synchronized! All milestones are fully up to date.';

        setSyncFeedback({ type: 'success', message: successMsg });
      } else {
        throw new Error(res?.message || 'Sync failed.');
      }
    } catch (err) {
      console.error('[Achievements Sync Error]:', err);
      setSyncFeedback({
        type: 'error',
        message:
          err.message ||
          (isHindi
            ? 'उपलब्धियां सिंक करने में विफल। कृपया पुनः प्रयास करें।'
            : 'Failed to synchronize achievements. Please try again.'),
      });
    } finally {
      setSyncing(false);
      // Auto-dismiss success notification after 5 seconds
      setTimeout(() => {
        setSyncFeedback((prev) => (prev?.type === 'success' ? null : prev));
      }, 5000);
    }
  };

  useEffect(() => {
    loadAchievementsData();
  }, [loadAchievementsData]);

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-300">
      {/* 1. Top Authenticated Header (Full Viewport Width) */}
      <DashboardNavbar
        user={user}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* 2. Main Workspace Layout with Sidebar */}
      <div className="flex-1 flex w-full relative">
        {/* Left Sidebar */}
        <DashboardSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Scrollable Main Content */}
        <main className="flex-1 min-w-0 w-full p-4 sm:p-5 lg:p-6 overflow-y-auto overflow-x-hidden">
          <div className="w-full max-w-full">
            {/* Top Toolbar: Label & Sync Achievements Button */}
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 flex items-center gap-1.5">
                  <span>{isHindi ? 'ट्रॉफियां एवं उपलब्धियां' : 'TROPHIES & MILESTONES'}</span>
                </h2>
                <p className="text-[11px] text-slate-400">
                  {isHindi
                    ? 'भारत भर में अपने ऐतिहासिक अभियान, बैज और धरोहर ज्ञान की प्रगति ट्रैक करें'
                    : 'Track your quests, badges and heritage mastery across Bharat.'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleSyncAchievements}
                disabled={loading || syncing}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer shadow-sm shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin text-amber-400' : ''}`} />
                <span>
                  {syncing
                    ? isHindi
                      ? 'सिंक हो रहा है...'
                      : 'Syncing...'
                    : isHindi
                    ? 'उपलब्धियां सिंक करें'
                    : 'Sync Achievements'}
                </span>
              </button>
            </div>

            {/* Sync Feedback Toast Notification Banner */}
            {syncFeedback && (
              <div
                className={`mb-4 p-3.5 rounded-2xl border text-xs flex items-center justify-between gap-3 transition-all animate-fadeIn ${
                  syncFeedback.type === 'success'
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                    : 'bg-red-950/60 border-red-500/40 text-red-200'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {syncFeedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  )}
                  <span className="font-medium truncate">{syncFeedback.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSyncFeedback(null)}
                  className="text-slate-400 hover:text-white text-xs font-bold px-2 py-0.5 rounded cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Loading / Error / Content Switch */}
            {loading ? (
              <div className="space-y-6">
                <div className="flex flex-col items-center justify-center py-10">
                  <Loader2 className="w-9 h-9 text-amber-400 animate-spin mb-3" />
                  <p className="text-slate-400 text-sm font-medium">
                    {isHindi
                      ? 'आपके ऐतिहासिक सम्मान और उपलब्धियां लोड हो रही हैं...'
                      : 'Loading your historical honors & milestones...'}
                  </p>
                </div>
                {/* Skeleton Cards Grid */}
                <AchievementGrid
                  achievements={[]}
                  loading={true}
                  selectedCategory="All"
                  onSelectCategory={() => {}}
                />
              </div>
            ) : error ? (
              <div className="rounded-2xl bg-red-950/40 border border-red-500/40 p-6 text-center max-w-md mx-auto my-12">
                <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
                <h3 className="text-white font-bold text-base mb-1">
                  {isHindi ? 'उपलब्धियां लोड करने में विफल' : 'Failed to Load Achievements'}
                </h3>
                <p className="text-xs text-red-300 mb-4">{error}</p>
                <button
                  type="button"
                  onClick={() => loadAchievementsData()}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold cursor-pointer transition-all"
                >
                  {isHindi ? 'पुनः प्रयास करें' : 'Try Again'}
                </button>
              </div>
            ) : (
              <>
                {/* 1. Hero Section (Spans available main content width) */}
                <AchievementHero
                  totalUnlocked={summary?.totalUnlocked || 0}
                  totalBadges={summary?.totalBadges || 22}
                  totalPoints={summary?.totalPoints || 0}
                />

                {/* 2. User Achievement Overview Summary Cards */}
                <AchievementSummary summary={summary} />

                {/* 3. Milestone & Recent Honors Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-6">
                  <NextMilestone milestone={milestone} />
                  <RecentUnlocks recentUnlocks={recentUnlocks} />
                </div>

                {/* 4. Category Mastery Progress Cards */}
                <AchievementCategories
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                />

                {/* 5. Main Achievements Grid with Filter Tabs, Search & Skeletons */}
                <AchievementGrid
                  achievements={achievements}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  loading={false}
                />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Achievements;
