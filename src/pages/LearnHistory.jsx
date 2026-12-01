import React, { useState, useEffect } from 'react';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import ProfilePhotoModal from '../components/dashboard/ProfilePhotoModal';
import LearnHistoryHero from '../components/learn-history/LearnHistoryHero';
import HistoryTimeline from '../components/learn-history/HistoryTimeline';
import TopicsGrid, { TOPIC_DEFAULT_LIST } from '../components/learn-history/TopicsGrid';
import FeaturedStories from '../components/learn-history/FeaturedStories';
import QuickQuiz from '../components/learn-history/QuickQuiz';
import UserProgressCard from '../components/learn-history/UserProgressCard';
import QuizPerformanceCard from '../components/learn-history/QuizPerformanceCard';
import AchievementsList from '../components/learn-history/AchievementsList';
import historyApi from '../services/historyApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getStoredUser } from '../services/dashboardApi';
import { Loader2, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';

const LearnHistory = () => {
  const { user: authUser, updateUser } = useAuth();
  const { isHindi } = useLanguage();
  const [user, setUser] = useState(authUser || getStoredUser());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  // Page dynamic states from MongoDB
  const [timelinePeriods, setTimelinePeriods] = useState([]);
  const [topics, setTopics] = useState(TOPIC_DEFAULT_LIST);
  const [stories, setStories] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [progress, setProgress] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [quizPerformance, setQuizPerformance] = useState(null);
  const [loadingPerformance, setLoadingPerformance] = useState(false);
  const [isResettingPerformance, setIsResettingPerformance] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionNotice, setActionNotice] = useState(null);

  // Sync authUser & load user data
  useEffect(() => {
    if (authUser) {
      setUser(authUser);
    } else {
      setUser(null);
      setQuizPerformance(null);
      setProgress(null);
    }
  }, [authUser]);

  // Load all authenticated history data
  const loadHistoryData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [timelineRes, topicsRes, storiesRes, quizRes, progRes, perfRes] = await Promise.all([
        historyApi.getTimeline().catch(() => ({ data: [] })),
        historyApi.getTopics().catch(() => ({ data: [] })),
        historyApi.getStories().catch(() => ({ data: [] })),
        historyApi.getQuizQuestions().catch(() => ({ questions: [] })),
        historyApi.getProgress().catch(() => ({ data: null })),
        historyApi.getQuizPerformance().catch(() => ({ data: null })),
      ]);

      if (timelineRes?.data) setTimelinePeriods(timelineRes.data);
      if (topicsRes?.data && topicsRes.data.length > 0) {
        setTopics(topicsRes.data);
      } else {
        setTopics(TOPIC_DEFAULT_LIST);
      }
      if (storiesRes?.data) setStories(storiesRes.data);
      if (quizRes?.questions) setQuizQuestions(quizRes.questions);

      if (progRes?.data) {
        setProgress(progRes.data);
        if (progRes.data.achievements) {
          setAchievements(progRes.data.achievements);
        }
      }

      if (perfRes?.data) {
        setQuizPerformance(perfRes.data);
      }
    } catch (err) {
      console.error('[LearnHistory] Data loading error:', err);
      setError('Unable to load history curriculum. Please check your connection and retry.');
    } finally {
      setLoading(false);
    }
  };

  // Dedicated Quiz Performance fetcher
  const loadQuizPerformance = async () => {
    try {
      setLoadingPerformance(true);
      const res = await historyApi.getQuizPerformance();
      if (res?.success && res.data) {
        setQuizPerformance(res.data);
      }
    } catch (err) {
      console.error('[LearnHistory] Error loading quiz performance:', err);
    } finally {
      setLoadingPerformance(false);
    }
  };

  // Reset Quiz Performance handler
  const handleResetQuizPerformance = async () => {
    try {
      setIsResettingPerformance(true);
      const res = await historyApi.resetQuizPerformance();
      if (res?.success) {
        showNotice('Quiz performance history has been reset.');
        await loadQuizPerformance();
        const progRes = await historyApi.getProgress().catch(() => null);
        if (progRes?.data) {
          setProgress(progRes.data);
        }
      }
    } catch (err) {
      console.error('[LearnHistory] Error resetting quiz performance:', err);
      showNotice('Failed to reset quiz performance.');
    } finally {
      setIsResettingPerformance(false);
    }
  };

  useEffect(() => {
    loadHistoryData();

    const handleBackendRestored = () => {
      loadHistoryData();
    };
    window.addEventListener('bharatverse_backend_restored', handleBackendRestored);
    return () => {
      window.removeEventListener('bharatverse_backend_restored', handleBackendRestored);
    };
  }, []);

  // Notice banner auto-dismiss
  const showNotice = (msg) => {
    setActionNotice(msg);
    setTimeout(() => {
      setActionNotice(null);
    }, 4500);
  };

  // 1. Explore Period handler
  const handleExplorePeriod = async (periodId) => {
    try {
      const res = await historyApi.explorePeriod(periodId);
      if (res?.data) {
        setProgress((prev) => ({
          ...prev,
          exploredPeriods: res.data.exploredPeriods,
        }));

        if (res.data.newlyUnlocked && res.data.newlyUnlocked.length > 0) {
          const badgeNames = res.data.newlyUnlocked.map((b) => b.title).join(', ');
          showNotice(`Achievement Unlocked: ${badgeNames}!`);
          // refresh achievements
          const achRes = await historyApi.getAchievements().catch(() => null);
          if (achRes?.data) setAchievements(achRes.data);
        } else {
          showNotice('Historical epoch explored! +25 XP added to your journey.');
        }
      }
    } catch (err) {
      console.error('Error exploring period:', err);
    }
  };

  // 2. Complete Topic handler
  const handleCompleteTopic = async (topicId) => {
    try {
      const res = await historyApi.completeTopic(topicId);
      if (res?.data) {
        setProgress((prev) => ({
          ...prev,
          completedTopics: res.data.completedTopics,
          historyTopicsCompleted: res.data.historyTopicsCompleted,
          completionPercentage: res.data.completionPercentage,
        }));

        if (res.data.newlyUnlocked && res.data.newlyUnlocked.length > 0) {
          const badgeNames = res.data.newlyUnlocked.map((b) => b.title).join(', ');
          showNotice(`Achievement Unlocked: ${badgeNames}!`);
          const achRes = await historyApi.getAchievements().catch(() => null);
          if (achRes?.data) setAchievements(achRes.data);
        } else {
          showNotice('History topic completed! +50 XP awarded.');
        }
      }
    } catch (err) {
      console.error('Error completing topic:', err);
    }
  };

  // 3. Complete Story handler
  const handleCompleteStory = async (storyId) => {
    try {
      const res = await historyApi.completeStory(storyId);
      if (res?.data) {
        setProgress((prev) => ({
          ...prev,
          completedStories: res.data.completedStories,
        }));
        showNotice('Story reading completed! +40 XP awarded.');
      }
    } catch (err) {
      console.error('Error completing story:', err);
    }
  };

  // 4. Submit Quiz handler
  const handleQuizSubmit = async (answers) => {
    try {
      const res = await historyApi.submitQuiz(answers);
      if (res) {
        // Refresh progress and quiz performance card immediately
        const progRes = await historyApi.getProgress().catch(() => null);
        if (progRes?.data) {
          setProgress(progRes.data);
          if (progRes.data.achievements) {
            setAchievements(progRes.data.achievements);
          }
        }
        await loadQuizPerformance();

        if (res.newAchievements && res.newAchievements.length > 0) {
          const names = res.newAchievements.map((b) => b.title).join(', ');
          showNotice(`Grand Achievement Unlocked: ${names}!`);
        } else {
          showNotice(`Quiz complete! You scored ${res.score} points.`);
        }
      }
      return res;
    } catch (err) {
      console.error('Error submitting quiz:', err);
      throw err;
    }
  };

  // Category filter scroll handler
  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    if (catId === 'timelines') {
      document.getElementById('timelines-section')?.scrollIntoView({ behavior: 'smooth' });
    } else if (catId === 'topics' || catId === 'personalities') {
      document.getElementById('topics-section')?.scrollIntoView({ behavior: 'smooth' });
    } else if (catId === 'stories') {
      document.getElementById('stories-section')?.scrollIntoView({ behavior: 'smooth' });
    } else if (catId === 'quizzes') {
      document.getElementById('quiz-section-hub')?.scrollIntoView({ behavior: 'smooth' });
    } else if (catId === 'achievements') {
      document.getElementById('achievements-section')?.scrollIntoView({ behavior: 'smooth' });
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
        {/* 2. Left Collapsible Sidebar with Learn History active */}
        <DashboardSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* 3. Learn History Scrollable Content */}
        <main className="flex-1 w-full min-h-[calc(100vh-4rem)] p-3 sm:p-5 lg:p-6 xl:p-8 space-y-8 max-w-[1600px] mx-auto overflow-x-hidden">
          {/* Action Notification Banner */}
          {actionNotice && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-emerald-500/10 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm flex items-center justify-between gap-3 animate-in fade-in duration-200 shadow-lg">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="font-semibold">{actionNotice}</span>
              </div>
              <button
                onClick={() => setActionNotice(null)}
                className="text-xs text-emerald-300 hover:text-white"
              >
                {isHindi ? 'खारिज करें' : 'Dismiss'}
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
                onClick={loadHistoryData}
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
                {isHindi ? 'भारतवर्ष के प्राचीन अभिलेखागार से विवरण प्राप्त किया जा रहा है...' : 'Retrieving ancient archives of BharatVerse...'}
              </p>
              <p className="text-xs text-gray-400">
                {isHindi ? 'समय-सीमाएँ, ऐतिहासिक कथाएँ और प्रश्नोत्तरी लोड हो रही हैं' : 'Loading timelines, stories, and quizzes from MongoDB'}
              </p>
            </div>
          ) : (
            <>
              {/* SECTION 1: Learn History Hero Section with Category Filters */}
              <LearnHistoryHero
                activeCategory={activeCategory}
                onSelectCategory={handleSelectCategory}
              />

              {/* Active Category Filter Reset Badge */}
              {activeCategory !== 'all' && (
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-[#F5B942]/30 text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 font-semibold">{isHindi ? 'सक्रिय फ़िल्टर:' : 'Active Filter:'}</span>
                    <span className="px-3 py-1 rounded-full bg-[#F5B942] text-[#050D18] font-bold uppercase text-[11px] shadow">
                      {activeCategory}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveCategory('all')}
                    className="text-xs text-[#F5B942] hover:text-amber-300 underline font-bold cursor-pointer"
                  >
                    {isHindi ? 'सभी श्रेणियाँ देखें' : 'View All Categories'}
                  </button>
                </div>
              )}

              {/* SECTION 2: Indian History Timeline (10 Circular Historical Image Nodes) */}
              {(activeCategory === 'all' || activeCategory === 'timelines') && (
                <HistoryTimeline
                  periods={timelinePeriods}
                  exploredPeriods={progress?.exploredPeriods || []}
                  onExplorePeriod={handleExplorePeriod}
                />
              )}

              {/* SECTION 3: Explore by Topics (6 Cards in ONE Horizontal Row on Desktop) */}
              {(activeCategory === 'all' || activeCategory === 'personalities') && (
                <TopicsGrid
                  topics={topics}
                  completedTopics={progress?.completedTopics || []}
                  onCompleteTopic={handleCompleteTopic}
                />
              )}

              {/* MAIN CONTENT VIEWS */}
              {activeCategory === 'all' ? (
                <div className="space-y-10">
                  {/* SECTION 4: Featured Stories (3 Cards & Reader Modal) */}
                  <div id="stories-section">
                    <FeaturedStories
                      stories={stories}
                      completedStories={progress?.completedStories || []}
                      onCompleteStory={handleCompleteStory}
                    />
                  </div>

                  {/* SECTION 5: Two-Column Quiz & Mastery Hub (Left: Quick Quiz, Right: Your Progress & Quiz Performance) */}
                  <div id="quiz-section-hub" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Column (7-8 Cols): Quick Quiz Panel */}
                    <div className="lg:col-span-7 xl:col-span-8">
                      <QuickQuiz
                        questions={quizQuestions}
                        onQuizSubmit={handleQuizSubmit}
                      />
                    </div>

                    {/* Right Column (4-5 Cols): Quiz Performance (Top) & Your Progress (Below) */}
                    <div id="right-column-panel" className="lg:col-span-5 xl:col-span-4 space-y-6 lg:sticky lg:top-20">
                      {/* 1. TOP: Quiz Performance Card */}
                      <QuizPerformanceCard
                        performance={quizPerformance}
                        loading={loadingPerformance}
                        onReset={handleResetQuizPerformance}
                        isResetting={isResettingPerformance}
                      />

                      {/* 2. BELOW: Your Progress Card */}
                      <UserProgressCard progress={progress} />
                    </div>
                  </div>

                  {/* SECTION 6: Achievements Section (4 Milestone Badges) */}
                  <div id="achievements-section">
                    <AchievementsList achievements={achievements} />
                  </div>
                </div>
              ) : (
                /* Focused Category Filter Views */
                <div className="space-y-8">
                  {activeCategory === 'stories' && (
                    <div id="stories-section">
                      <FeaturedStories
                        stories={stories}
                        completedStories={progress?.completedStories || []}
                        onCompleteStory={handleCompleteStory}
                      />
                    </div>
                  )}

                  {activeCategory === 'quizzes' && (
                    <div id="quiz-section-hub" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {/* Left: Quick Quiz Panel */}
                      <div className="lg:col-span-7 xl:col-span-8">
                        <QuickQuiz
                          questions={quizQuestions}
                          onQuizSubmit={handleQuizSubmit}
                        />
                      </div>
                      {/* Right: Quiz Performance (Top) & Your Progress (Below) */}
                      <div className="lg:col-span-5 xl:col-span-4 space-y-6">
                        <QuizPerformanceCard
                          performance={quizPerformance}
                          loading={loadingPerformance}
                          onReset={handleResetQuizPerformance}
                          isResetting={isResettingPerformance}
                        />
                        <UserProgressCard progress={progress} />
                      </div>
                    </div>
                  )}

                  {activeCategory === 'achievements' && (
                    <div id="achievements-section" className="space-y-6">
                      <AchievementsList achievements={achievements} />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <QuizPerformanceCard
                          performance={quizPerformance}
                          loading={loadingPerformance}
                          onReset={handleResetQuizPerformance}
                          isResetting={isResettingPerformance}
                        />
                        <UserProgressCard progress={progress} />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </main>
      </div>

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

export default LearnHistory;
