import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Sun, 
  Moon,
  Bell, 
  ChevronDown, 
  User, 
  LayoutDashboard,
  Settings, 
  LogOut, 
  Menu, 
  X,
  Sparkles,
  Shield,
  BookOpen,
  Trophy,
  CheckCheck,
  CheckCircle2,
  Camera,
  Inbox,
  Loader2,
  Languages,
} from 'lucide-react';
import dashboardApi from '../../services/dashboardApi';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { getProfileImageUrl } from '../../utils/imageUrl';

const formatTimeAgo = (dateStr) => {
  if (!dateStr) return 'Just now';
  const diff = Date.now() - new Date(dateStr).getTime();
  if (isNaN(diff)) return 'Just now';
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
};

const getNotifIcon = (type) => {
  switch (type) {
    case 'achievement':
      return <Trophy className="w-4 h-4 text-[#F5B942] shrink-0" />;
    case 'quest':
      return <Shield className="w-4 h-4 text-cyan-400 shrink-0" />;
    case 'quiz':
      return <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />;
    case 'event':
      return <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />;
    default:
      return <Bell className="w-4 h-4 text-[#F5B942] shrink-0" />;
  }
};

const DashboardNavbar = ({ user: propUser, onToggleSidebar, onEditPhoto }) => {
  const navigate = useNavigate();
  const { user: authUser, logout } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const { t, language, setLanguage, isHindi } = useLanguage();

  // Prefer authUser if updated, fallback to propUser
  const currentUser = authUser || propUser;

  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Real backend notifications state
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loadingNotifs, setLoadingNotifs] = useState(false);

  const profileRef = useRef(null);
  const notifRef = useRef(null);

  // Fetch actual notifications for authenticated user
  const fetchNotifications = useCallback(async () => {
    try {
      setLoadingNotifs(true);
      const res = await dashboardApi.getNotifications();
      if (res && res.notifications) {
        setNotifications(res.notifications);
        setUnreadCount(res.unreadCount ?? res.notifications.filter(n => !n.isRead).length);
      }
    } catch (err) {
      console.warn('[Notifications Fetch Error]:', err);
    } finally {
      setLoadingNotifs(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Handle Mark All As Read
  const handleMarkAllRead = async () => {
    try {
      // Optimistic update
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
      await dashboardApi.markAllNotificationsAsRead();
    } catch (err) {
      console.error('Failed to mark all as read:', err);
      // Refetch to sync
      fetchNotifications();
    }
  };

  // Handle Click Single Notification to Mark as Read
  const handleNotificationClick = async (notif) => {
    if (!notif.isRead && notif._id) {
      try {
        setNotifications((prev) =>
          prev.map((n) => (n._id === notif._id ? { ...n, isRead: true } : n))
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
        await dashboardApi.markNotificationAsRead(notif._id);
      } catch (err) {
        console.warn('Failed to mark single notification as read:', err);
      }
    }
    if (notif.link) {
      setNotificationsOpen(false);
      navigate(notif.link);
    }
  };

  // Toggle Dropdowns mutually exclusively
  const toggleProfile = () => {
    setProfileOpen((prev) => !prev);
    setNotificationsOpen(false);
  };

  const toggleNotifications = () => {
    const nextState = !notificationsOpen;
    setNotificationsOpen(nextState);
    setProfileOpen(false);
    if (nextState) {
      fetchNotifications();
    }
  };

  // Close dropdowns on outside click & Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProfileOpen(false);
        setNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    setProfileOpen(false);
    await logout();
    navigate('/login');
  };

  const displayName = currentUser?.fullName || currentUser?.name || 'Bharat Explorer';
  const displayEmail = currentUser?.email || 'explorer@bharatverse.in';
  const displayRole = currentUser?.role 
    ? (currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1))
    : 'Student';
  
  const profilePhoto = getProfileImageUrl(currentUser?.profilePhoto || currentUser?.profileImage);

  return (
    <header className="sticky top-0 z-50 w-full max-w-full bg-[#050D18]/95 dark:bg-[#050D18]/95 light:bg-white/95 backdrop-blur-md border-b border-white/10 dark:border-white/10 light:border-slate-200 select-none overflow-visible">
      <div className="w-full max-w-full px-2.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Hamburger & Brand */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden p-1.5 sm:p-2 rounded-lg text-gray-300 dark:text-gray-300 light:text-gray-700 hover:text-white dark:hover:text-white light:hover:text-black hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 transition-colors"
            title="Toggle Sidebar Navigation"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/dashboard" className="flex items-center gap-2 group min-w-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#F5B942]/10 border border-[#F5B942]/30 flex items-center justify-center shadow-[0_0_10px_rgba(245,185,66,0.2)] group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/assets/temple-logo.png"
                alt="BharatVerse Mandir Logo"
                className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
              />
            </div>
            <span className="font-display font-extrabold text-base sm:text-xl tracking-wide truncate">
              <span className="text-white dark:text-white light:text-slate-900">Bharat</span>
              <span className="text-[#F5B942] ml-0.5">Verse</span>
            </span>
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-auto">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('common.searchPlaceholder', 'Search for topics, rulers, places, events...')}
              className="w-full bg-[#071827]/80 dark:bg-[#071827]/80 light:bg-slate-100 border border-white/10 dark:border-white/10 light:border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs sm:text-sm text-white dark:text-white light:text-slate-900 placeholder-gray-400 focus:outline-none focus:border-[#F5B942] focus:ring-1 focus:ring-[#F5B942]/40 transition-colors"
            />
          </div>
        </div>

        {/* Right: Language Pill, Theme Toggle, Notifications & Profile Avatar */}
        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          
          {/* Language Switcher Pill */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
            className="flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-xs font-bold transition-all border border-[#F5B942]/40 bg-[#F5B942]/10 hover:bg-[#F5B942]/20 text-[#F5B942] cursor-pointer shadow-sm"
            title={language === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
          >
            <Languages className="w-3.5 h-3.5" />
            <span className="font-sans">{language === 'hi' ? 'EN' : 'हिन्दी'}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-300 dark:text-gray-300 light:text-slate-700 hover:text-[#F5B942] hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 transition-colors cursor-pointer"
            title={isDark ? "Switch to Light Mode" : "Switch to Deep Indian Night Mode"}
            aria-label="Toggle color theme"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-[#F5B942]" />
            ) : (
              <Moon className="w-5 h-5 text-slate-800" />
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={toggleNotifications}
              className={`relative p-2 rounded-full text-gray-300 dark:text-gray-300 light:text-slate-700 hover:text-[#F5B942] hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 transition-colors cursor-pointer ${
                notificationsOpen ? 'bg-white/10 dark:bg-white/10 light:bg-slate-200 text-[#F5B942]' : ''
              }`}
              title="Notifications"
              aria-label="View notifications"
              aria-expanded={notificationsOpen}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow animate-pulse">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div 
                className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#071827] dark:bg-[#071827] light:bg-white border border-[#F5B942]/30 dark:border-[#F5B942]/30 light:border-slate-200 shadow-2xl p-4 text-left z-50 animate-in fade-in zoom-in-95 duration-150"
                style={{ filter: 'drop-shadow(0 20px 25px rgba(0, 0, 0, 0.4))' }}
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10 dark:border-white/10 light:border-slate-100">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#F5B942]" />
                    <h4 className="text-xs font-bold text-white dark:text-white light:text-slate-900 uppercase tracking-wider">
                      {t('settings.tabs.notifications', 'Notifications')}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F5B942]/20 text-[#F5B942] font-semibold">
                        {unreadCount} {t('common.unread', 'Unread')}
                      </span>
                    )}
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="text-[11px] text-[#F5B942] hover:underline flex items-center gap-1 font-medium cursor-pointer"
                        title="Mark all notifications as read"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>{t('common.markAllRead', 'Mark All as Read')}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Notifications List */}
                <div className="space-y-2 mt-3 max-h-72 overflow-y-auto pr-1">
                  {loadingNotifs && notifications.length === 0 ? (
                    <div className="py-8 flex flex-col items-center justify-center gap-2 text-gray-400">
                      <Loader2 className="w-5 h-5 text-[#F5B942] animate-spin" />
                      <span className="text-xs">{isHindi ? 'सूचनाएं लोड हो रही हैं...' : 'Loading notifications...'}</span>
                    </div>
                  ) : notifications.length === 0 ? (
                    <div className="py-8 flex flex-col items-center justify-center gap-2 text-center text-gray-400 light:text-slate-500">
                      <div className="w-10 h-10 rounded-full bg-[#F5B942]/10 flex items-center justify-center text-[#F5B942]">
                        <Inbox className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-semibold text-white dark:text-white light:text-slate-800">
                        {isHindi ? 'कोई नई सूचना नहीं' : 'No notifications yet'}
                      </p>
                      <p className="text-[11px] max-w-[200px]">
                        {isHindi ? 'आपकी सभी ऐतिहासिक गतिविधियाँ अद्यतन हैं!' : "You're all caught up with your historical exploration!"}
                      </p>
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n._id || n.id}
                        onClick={() => handleNotificationClick(n)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer ${
                          !n.isRead
                            ? 'bg-[#050D18] dark:bg-[#050D18] light:bg-amber-50/60 border-[#F5B942]/30 hover:border-[#F5B942]/60'
                            : 'bg-[#050D18]/50 dark:bg-[#050D18]/50 light:bg-slate-50 border-white/5 dark:border-white/5 light:border-slate-100 hover:bg-[#050D18] dark:hover:bg-[#050D18] light:hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="mt-0.5">
                            {getNotifIcon(n.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-1.5">
                              <h5 className={`text-xs font-semibold leading-tight truncate ${
                                !n.isRead 
                                  ? 'text-white dark:text-white light:text-slate-900 font-bold' 
                                  : 'text-gray-300 dark:text-gray-300 light:text-slate-700'
                              }`}>
                                {n.title}
                              </h5>
                              <span className="text-[10px] text-gray-400 dark:text-gray-400 light:text-slate-500 shrink-0">
                                {formatTimeAgo(n.createdAt || n.time)}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-600 mt-1 leading-relaxed line-clamp-2">
                              {n.description || n.desc}
                            </p>
                          </div>
                          {!n.isRead && (
                            <span className="w-2 h-2 rounded-full bg-[#F5B942] shrink-0 mt-1" />
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer: View All Notifications */}
                <div className="pt-3 mt-2 border-t border-white/10 dark:border-white/10 light:border-slate-100 flex items-center justify-between text-xs">
                  <Link
                    to="/settings"
                    onClick={() => setNotificationsOpen(false)}
                    className="w-full text-center py-1.5 rounded-lg text-[#F5B942] hover:bg-[#F5B942]/10 font-semibold transition-colors"
                  >
                    {isHindi ? 'सभी सूचनाएं देखें' : 'View All Notifications'}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={toggleProfile}
              className={`flex items-center gap-2.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl transition-all cursor-pointer border ${
                profileOpen
                  ? 'bg-white/10 dark:bg-white/10 light:bg-slate-100 border-[#F5B942]/50'
                  : 'hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 border-transparent hover:border-white/10 dark:hover:border-white/10 light:hover:border-slate-200'
              }`}
              title="User Profile Menu"
              aria-label="User Profile"
              aria-expanded={profileOpen}
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#F5B942]/60 overflow-hidden bg-[#071827] flex items-center justify-center shrink-0 shadow-[0_0_8px_rgba(245,185,66,0.3)]">
                <img
                  src={profilePhoto}
                  alt={displayName}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/user-avatar.png';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-bold text-white dark:text-white light:text-slate-900 tracking-wide leading-tight truncate max-w-[130px]">
                  {displayName}
                </span>
                <span className="text-[10px] text-[#F5B942] font-semibold leading-tight mt-0.5 truncate max-w-[130px]">
                  {displayRole}
                </span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-gray-400 hidden sm:block transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
            </button>

            {profileOpen && (
              <div 
                className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#071827] dark:bg-[#071827] light:bg-white border border-[#F5B942]/35 dark:border-[#F5B942]/35 light:border-slate-200 shadow-2xl p-3 text-left z-50 animate-in fade-in zoom-in-95 duration-150"
                style={{ filter: 'drop-shadow(0 20px 25px rgba(0, 0, 0, 0.4))' }}
              >
                {/* User info card inside dropdown */}
                <div className="p-3 rounded-xl bg-[#050D18]/90 dark:bg-[#050D18]/90 light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-[#F5B942] overflow-hidden shrink-0 shadow-sm">
                      <img
                        src={profilePhoto}
                        alt={displayName}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/assets/user-avatar.png';
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold text-white dark:text-white light:text-slate-900 truncate">
                        {displayName}
                      </span>
                      <span className="text-[10px] text-gray-400 dark:text-gray-400 light:text-slate-500 truncate">
                        {displayEmail}
                      </span>
                      <span className="text-[10px] text-[#F5B942] font-semibold mt-0.5 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        {isHindi ? 'पद' : 'Role'}: {isHindi && displayRole === 'Student' ? 'विद्यार्थी' : displayRole}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dropdown Navigation Links */}
                <div className="space-y-1 text-xs">
                  {onEditPhoto && (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        onEditPhoto();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-gray-300 dark:text-gray-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 transition-colors cursor-pointer text-left"
                    >
                      <Camera className="w-4 h-4 text-[#F5B942]" />
                      <span>{t('settings.changePhoto', 'Change Profile Photo')}</span>
                    </button>
                  )}

                  {/* My Profile */}
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-gray-300 dark:text-gray-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 transition-colors"
                  >
                    <User className="w-4 h-4 text-[#F5B942]" />
                    <span>{t('nav.profile', 'My Profile')}</span>
                  </Link>

                  {/* My Dashboard */}
                  <Link
                    to="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-gray-300 dark:text-gray-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#F5B942]" />
                    <span>{t('nav.dashboard', 'My Dashboard')}</span>
                  </Link>

                  {/* Account Settings */}
                  <Link
                    to="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-gray-300 dark:text-gray-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-gray-400 dark:text-gray-400 light:text-slate-500" />
                    <span>{t('nav.accountSettings', 'Account Settings')}</span>
                  </Link>
                </div>

                <div className="border-t border-white/10 dark:border-white/10 light:border-slate-100 my-2" />

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-red-400 hover:text-red-300 light:text-red-600 light:hover:text-red-700 hover:bg-red-500/10 transition-colors text-xs font-semibold cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t('nav.logout', 'Logout')}</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};

export default DashboardNavbar;
