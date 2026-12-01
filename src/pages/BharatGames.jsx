import React, { useState, useEffect, useCallback } from 'react';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import ProfilePhotoModal from '../components/dashboard/ProfilePhotoModal';
import BharatGamesHero from '../components/bharatgames/BharatGamesHero';
import GameSelectionCards from '../components/bharatgames/GameSelectionCards';
import ChaturangaBoard from '../components/bharatgames/ChaturangaBoard';
import PachisiBoard from '../components/bharatgames/PachisiBoard';
import MokshaPatamBoard from '../components/bharatgames/MokshaPatamBoard';
import AboutChaturangaPanel from '../components/bharatgames/AboutChaturangaPanel';
import GameTutorialCard from '../components/bharatgames/GameTutorialCard';
import GlobalLeaderboardPanel from '../components/bharatgames/GlobalLeaderboardPanel';
import GameHistoryModal from '../components/bharatgames/GameHistoryModal';
import TutorialModal from '../components/bharatgames/TutorialModal';
import gamesApi from '../services/gamesApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getStoredUser } from '../services/dashboardApi';
import { Loader2, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';

const BharatGames = () => {
  const { user: authUser, updateUser, refreshUser } = useAuth();
  const { isHindi } = useLanguage();
  const [user, setUser] = useState(authUser || getStoredUser());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);

  // Active views & navigation
  const [activeTab, setActiveTab] = useState('all');
  const [activeGameView, setActiveGameView] = useState('chaturanga'); // 'chaturanga' or 'pachisi'
  const [activeSession, setActiveSession] = useState(null);

  // Leaderboard and User Stats
  const [leaderboard, setLeaderboard] = useState([]);
  const [userStats, setUserStats] = useState(null);

  // Modals
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [historyGameSlug, setHistoryGameSlug] = useState('chaturanga');
  const [tutorialModalOpen, setTutorialModalOpen] = useState(false);

  // Loading & Feedback
  const [loading, setLoading] = useState(true);
  const [isRetrying, setIsRetrying] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [isAIThinking, setIsAIThinking] = useState(false);
  const [error, setError] = useState(null);
  const [errorInfo, setErrorInfo] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync authUser
  useEffect(() => {
    if (authUser) setUser(authUser);
  }, [authUser]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Initial Data Loader
  const loadPageData = useCallback(async (isRetryAction = false) => {
    if (isRetryAction) {
      setIsRetrying(true);
    } else {
      setLoading(true);
    }
    setError(null);
    setErrorInfo(null);
    let sessionInitialized = false;
    let catalogError = null;

    try {
      const [gamesRes, lbRes, statsRes] = await Promise.all([
        gamesApi.getGames().catch((e) => {
          console.warn('[gamesApi.getGames]', e.message);
          catalogError = e;
          return { games: [] };
        }),
        gamesApi.getLeaderboard().catch((e) => {
          console.warn('[gamesApi.getLeaderboard]', e.message);
          return { leaderboard: [] };
        }),
        gamesApi.getMyStats().catch((e) => {
          console.warn('[gamesApi.getMyStats]', e.message);
          return { stats: null };
        }),
      ]);

      if (lbRes?.leaderboard) setLeaderboard(lbRes.leaderboard);
      if (statsRes?.stats) setUserStats(statsRes.stats);

      // Start initial Chaturanga session if none exists
      try {
        const sessionRes = await gamesApi.createSession({
          gameSlug: 'chaturanga',
          gameMode: 'vs-ai-medium',
          difficulty: 'medium',
        });
        if (sessionRes?.session) {
          setActiveSession(sessionRes.session);
          sessionInitialized = true;
        }
      } catch (sessErr) {
        console.warn('[BharatGames Session Init]:', sessErr.message);
      }

      // Check if both catalog and session totally failed (e.g. backend server is not running)
      const hasCatalog = Array.isArray(gamesRes?.games) && gamesRes.games.length > 0;
      if (!hasCatalog && !sessionInitialized) {
        const errMsg = isHindi
          ? 'खेल सर्वर से कनेक्ट करने में विफल। कृपया सुनिश्चित करें कि बैकएंड सर्वर चालू है।'
          : 'Failed to connect to games server. Please check your network and ensure the backend is running.';
        setError(errMsg);
        setErrorInfo({
          message: errMsg,
          category: catalogError?.category || 'ECONNREFUSED',
          status: catalogError?.status || 'OFFLINE',
          endpoint: catalogError?.endpoint || '/games',
          url: catalogError?.url || 'http://localhost:5000/api/games',
        });
      }
    } catch (err) {
      console.error('[BharatGames Data Load Error]:', err);
      const errMsg =
        err.message?.includes('connect') || err.isConnectionError
          ? isHindi
            ? 'खेल सर्वर से संपर्क नहीं हो सका। कृपया जांचें कि बैकएंड सर्वर चालू है।'
            : 'Failed to connect to games server. Please check your network and ensure the backend is running.'
          : err.message;
      setError(errMsg);
      setErrorInfo({
        message: errMsg,
        category: err.category || (err.isConnectionError ? 'ECONNREFUSED' : 'SERVER_ERROR'),
        status: err.status || 'ERROR',
        endpoint: err.endpoint || '/games',
        url: err.url || 'http://localhost:5000/api/games',
      });
    } finally {
      setLoading(false);
      setIsRetrying(false);
    }
  }, [isHindi]);

  useEffect(() => {
    loadPageData();
  }, [loadPageData]);

  // Launch a new match
  const handleStartNewGame = async ({
    gameSlug = 'chaturanga',
    gameMode = 'vs-ai-medium',
    difficulty = 'medium',
    roomCode,
  }) => {
    setActionLoading(true);
    try {
      const res = await gamesApi.createSession({
        gameSlug,
        gameMode,
        difficulty,
        roomCode,
      });
      if (res?.session) {
        setActiveSession(res.session);
        setActiveGameView(gameSlug);
        showToast(`Started new ${res.session.gameName} match!`);
      }
    } catch (err) {
      console.error('[New Game Error]:', err);
      showToast(err.message || 'Failed to start match');
    } finally {
      setActionLoading(false);
    }
  };

  // Move handler
  const handleMakeMove = async (moveData) => {
    if (!activeSession?._id) return;
    setActionLoading(true);
    setIsAIThinking(true);
    try {
      const res = await gamesApi.makeMove(activeSession._id, moveData);
      if (res?.session) {
        setActiveSession(res.session);

        if (res.gameEnded) {
          showToast(res.message);
          // Refresh leaderboard & user stats
          gamesApi.getLeaderboard().then((lb) => lb?.leaderboard && setLeaderboard(lb.leaderboard));
          gamesApi.getMyStats().then((st) => st?.stats && setUserStats(st.stats));
        } else if (res.aiMove) {
          showToast(res.aiMove.notation);
        }
      }
    } catch (err) {
      console.error('[Make Move Error]:', err);
      showToast(err.message || 'Illegal or rejected move');
    } finally {
      setActionLoading(false);
      setIsAIThinking(false);
    }
  };

  // Undo move handler
  const handleUndoMove = async () => {
    if (!activeSession?._id) return;
    setActionLoading(true);
    try {
      const res = await gamesApi.undoMove(activeSession._id);
      if (res?.session) {
        setActiveSession(res.session);
        showToast('Previous move undone');
      }
    } catch (err) {
      showToast(err.message || 'Failed to undo move');
    } finally {
      setActionLoading(false);
    }
  };

  // Resign match
  const handleResign = async () => {
    if (!activeSession?._id) return;
    setActionLoading(true);
    try {
      const res = await gamesApi.resignSession(activeSession._id);
      if (res?.session) {
        setActiveSession(res.session);
        showToast('Match resigned');
        gamesApi.getLeaderboard().then((lb) => lb?.leaderboard && setLeaderboard(lb.leaderboard));
        gamesApi.getMyStats().then((st) => st?.stats && setUserStats(st.stats));
      }
    } catch (err) {
      showToast(err.message || 'Failed to resign');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenHistory = (slug) => {
    setHistoryGameSlug(slug);
    setHistoryModalOpen(true);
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
        {/* Left Sidebar (Bharat Games is active) */}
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
                {isHindi
                  ? 'भारत के प्राचीन क्रीड़ा कक्ष में प्रवेश किया जा रहा है...'
                  : 'Entering the ancient gaming halls of Bharat...'}
              </p>
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-500/40 bg-[#071322] p-8 text-center space-y-4 max-w-lg mx-auto shadow-2xl">
              <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto text-red-400">
                <AlertCircle className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white tracking-wide">
                  {isHindi ? 'कनेक्शन त्रुटि' : 'Connection Error'}
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">{error}</p>
              </div>

              {errorInfo?.category && (
                <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-amber-400/90 bg-amber-500/10 border border-amber-500/20 rounded-lg py-1 px-3 w-fit mx-auto">
                  <span>Diagnostic Code:</span>
                  <span className="font-semibold uppercase">{errorInfo.category}</span>
                  {errorInfo.status && <span>({errorInfo.status})</span>}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  disabled={isRetrying}
                  onClick={() => loadPageData(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#F5B942] hover:bg-[#E5A832] disabled:opacity-60 disabled:cursor-not-allowed text-black text-xs font-bold transition-all shadow-md active:scale-95"
                >
                  {isRetrying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-black" />
                      <span>{isHindi ? 'पुनः प्रयास हो रहा है...' : 'Reconnecting...'}</span>
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 text-black" />
                      <span>{isHindi ? 'पुनः प्रयास करें' : 'Retry Connection'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Bharat Games Hero Banner */}
              <BharatGamesHero
                activeTab={activeTab}
                onSelectTab={(tabId) => {
                  setActiveTab(tabId);
                  if (tabId === 'chaturanga' || tabId === 'pachisi' || tabId === 'moksha-patam') {
                    setActiveGameView(tabId);
                    if (activeSession?.gameSlug !== tabId) {
                      handleStartNewGame({ gameSlug: tabId, gameMode: 'vs-ai-medium' });
                    }
                  }
                }}
                onOpenTutorial={() => setTutorialModalOpen(true)}
              />

              {/* Two Column Layout: Center 70% Games Arena & Right 30% Info Panels */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                {/* Center / Left 8 Columns (Games Arena & Active Board) */}
                <div className="xl:col-span-8 space-y-8">
                  {/* Game Selection Cards Section */}
                  <GameSelectionCards
                    activeGame={activeGameView}
                    onPlayChaturanga={() => {
                      setActiveGameView('chaturanga');
                      if (activeSession?.gameSlug !== 'chaturanga') {
                        handleStartNewGame({ gameSlug: 'chaturanga', gameMode: 'vs-ai-medium' });
                      }
                    }}
                    onPlayPachisi={() => {
                      setActiveGameView('pachisi');
                      if (activeSession?.gameSlug !== 'pachisi') {
                        handleStartNewGame({ gameSlug: 'pachisi', gameMode: 'vs-ai-medium' });
                      }
                    }}
                    onPlayMokshaPatam={() => {
                      setActiveGameView('moksha-patam');
                      if (activeSession?.gameSlug !== 'moksha-patam') {
                        handleStartNewGame({ gameSlug: 'moksha-patam', gameMode: 'vs-ai-medium' });
                      }
                    }}
                    onOpenHistory={handleOpenHistory}
                  />

                  {/* Active Play Area Title Banner */}
                  <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#F5B942] animate-ping" />
                      <h2 className="text-lg font-bold text-white font-serif">
                        {isHindi ? 'वर्तमान मुकाबला: ' : 'Live Match: '}
                        <span className="text-[#F5B942]">
                          {activeGameView === 'chaturanga'
                            ? (isHindi ? 'चतुरंग अष्टपद' : 'Chaturanga Ashtapada')
                            : activeGameView === 'pachisi'
                            ? (isHindi ? 'पचीसी क्रूसाकार' : 'Pachisi Cruciform Arena')
                            : (isHindi ? 'मोक्ष पटम (ज्ञान चौपड़)' : 'Moksha Patam (Gyan Chauper)')}
                        </span>
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-300">
                      <span>{isHindi ? 'प्राप्तांक: ' : 'Score: '}{userStats?.totalPoints || 0} XP</span>
                      <span>•</span>
                      <span>{isHindi ? 'रैंक: ' : 'Rank: '}#{userStats?.rank || 1}</span>
                    </div>
                  </div>

                  {/* LIVE CHATURANGA BOARD */}
                  {activeGameView === 'chaturanga' && (
                    <ChaturangaBoard
                      session={activeSession}
                      onMakeMove={handleMakeMove}
                      onUndoMove={handleUndoMove}
                      onResign={handleResign}
                      onNewGame={handleStartNewGame}
                      loading={actionLoading}
                      isAIThinking={isAIThinking}
                    />
                  )}

                  {/* LIVE PACHISI BOARD */}
                  {activeGameView === 'pachisi' && (
                    <PachisiBoard
                      session={activeSession}
                      onMakeMove={handleMakeMove}
                      onUndoMove={handleUndoMove}
                      onResign={handleResign}
                      onNewGame={handleStartNewGame}
                      loading={actionLoading}
                      isAIThinking={isAIThinking}
                    />
                  )}

                  {/* LIVE MOKSHA PATAM BOARD */}
                  {activeGameView === 'moksha-patam' && (
                    <MokshaPatamBoard
                      session={activeSession}
                      onMakeMove={handleMakeMove}
                      onUndoMove={handleUndoMove}
                      onResign={handleResign}
                      onNewGame={handleStartNewGame}
                      loading={actionLoading}
                      isAIThinking={isAIThinking}
                    />
                  )}
                </div>

                {/* Right 4 Columns: About Panel, Game Tutorial & Global Leaderboard */}
                <div className="xl:col-span-4 space-y-6">
                  {/* About Chaturanga Panel */}
                  <AboutChaturangaPanel onOpenHistory={handleOpenHistory} />

                  {/* Game Tutorial Card */}
                  <GameTutorialCard onOpenTutorial={() => setTutorialModalOpen(true)} />

                  {/* Global Leaderboard Panel */}
                  <GlobalLeaderboardPanel
                    leaderboard={leaderboard}
                    currentUser={user}
                  />
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Modals */}
      <ProfilePhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        user={user}
        onPhotoUpdated={(updatedUser) => {
          updateUser(updatedUser);
          setUser(updatedUser);
          refreshUser();
        }}
      />

      <GameHistoryModal
        isOpen={historyModalOpen}
        onClose={() => setHistoryModalOpen(false)}
        gameSlug={historyGameSlug}
      />

      <TutorialModal
        isOpen={tutorialModalOpen}
        onClose={() => setTutorialModalOpen(false)}
      />
    </div>
  );
};

export default BharatGames;
