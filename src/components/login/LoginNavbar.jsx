import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  ChevronDown, 
  User, 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  CheckCircle2, 
  Menu,
  Sparkles,
  Inbox
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getProfileImageUrl } from '../../utils/imageUrl';
import dashboardApi from '../../services/dashboardApi';

const LoginNavbar = ({ onToggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { toggleTheme, isDark } = useTheme();
  const { user, isAuthenticated, loading, logout } = useAuth();
  const { isHindi, setLanguage } = useLanguage();
  
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Fetch real notifications if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      dashboardApi.getNotifications()
        .then((res) => {
          if (res && res.notifications) {
            setNotifications(res.notifications);
            setUnreadCount(res.unreadCount ?? res.notifications.filter(n => !n.isRead).length);
          }
        })
        .catch(() => {});
    } else {
      setNotifications([]);
      setUnreadCount(0);
    }
  }, [isAuthenticated]);

  // Handle outside click & escape key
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
    setNotificationsOpen(false);
    await logout();
    showToast('Successfully logged out of BharatVerse.');
    navigate('/login');
  };

  const displayName = user?.fullName || user?.username || user?.name || '';
  const displayRole = user?.role ? (user.role.charAt(0).toUpperCase() + user.role.slice(1)) : 'Student';
  const profilePhoto = getProfileImageUrl(user?.profileImage);

  return (
    <header className="w-full sticky top-0 z-40 bg-[#050D18]/95 dark:bg-[#050D18]/95 light:bg-white/95 backdrop-blur-md border-b border-white/10 dark:border-white/10 light:border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between select-none">
      {/* Toast popup */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#0B1725] border border-[#F5B942]/60 text-[#F5B942] px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-sm animate-in fade-in slide-in-from-top-2 duration-200">
          <CheckCircle2 className="w-4 h-4 text-[#F5B942]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* LEFT: Mobile Menu Button + Temple Logo & Brand */}
      <div className="flex items-center gap-3 shrink-0">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="p-1.5 rounded-lg text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 md:hidden"
            title="Toggle Navigation Menu"
            aria-label="Toggle Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center transition-transform group-hover:scale-105">
            <img
              src="/assets/temple-logo.png"
              alt="BharatVerse Mandir Logo"
              className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(245,185,66,0.6)]"
            />
          </div>
          <span className="font-display font-extrabold text-xl sm:text-2xl tracking-wide flex items-baseline">
            <span className="text-white dark:text-white light:text-slate-900">Bharat</span>
            <span className="text-[#F5B942] ml-0.5">Verse</span>
          </span>
        </Link>
      </div>

      {/* CENTER: Search Input */}
      <div className="hidden md:flex items-center flex-1 max-w-xl mx-4 lg:mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchQuery.trim()) {
                showToast(`Searching for "${searchQuery}"...`);
              }
            }}
            placeholder={isHindi ? 'स्मारकों, स्थानों, शासकों, खोजों की खोज करें...' : 'Search for monuments, places, rulers, quests...'}
            className="w-full bg-[#071827] dark:bg-[#071827] light:bg-slate-100 border border-white/15 dark:border-white/15 light:border-slate-200 focus:border-[#F5B942]/70 focus:outline-none focus:ring-1 focus:ring-[#F5B942]/50 text-white dark:text-white light:text-slate-900 placeholder-[#9CA3AF] text-xs sm:text-sm pl-10 pr-4 py-2 rounded-xl transition-all shadow-inner"
          />
        </div>
      </div>

      {/* RIGHT: Language Toggle, Theme Toggle & Dynamic Auth / Guest Section */}
      <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
        {/* Language Switcher */}
        <button
          onClick={() => {
            const next = isHindi ? 'en' : 'hi';
            setLanguage(next);
            showToast(next === 'hi' ? 'भाषा हिन्दी में परिवर्तित की गई' : 'Language switched to English');
          }}
          className="px-2.5 py-1 rounded-lg text-xs font-bold border border-[#F5B942]/40 bg-[#F5B942]/10 text-[#F5B942] hover:bg-[#F5B942]/20 transition-all cursor-pointer"
          title={isHindi ? "Switch to English" : "हिन्दी में बदलें"}
        >
          {isHindi ? 'EN' : 'हिन्दी'}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => {
            toggleTheme();
            showToast(isDark ? 'Switched to Light Mode' : 'Switched to Deep Indian Night Mode');
          }}
          className="p-2 rounded-lg text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 transition-colors cursor-pointer"
          title={isDark ? "Switch to Light Mode" : "Switch to Deep Indian Night Mode"}
          aria-label="Toggle Theme"
        >
          {isDark ? <Sun className="w-4.5 h-4.5 text-[#F5B942]" /> : <Moon className="w-4.5 h-4.5 text-slate-800" />}
        </button>

        {/* Dynamic Section: Authenticated vs Guest */}
        {loading ? (
          <div className="w-28 h-8 animate-pulse bg-white/5 rounded-lg" />
        ) : isAuthenticated && user ? (
          <>
            {/* Notification Bell (Only for Authenticated users) */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileOpen(false);
                }}
                className="relative p-2 rounded-lg text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] hover:bg-white/5 transition-colors cursor-pointer"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#EF4444] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#050D18]">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-[#071827] dark:bg-[#071827] light:bg-white border border-[#F5B942]/30 dark:border-[#F5B942]/30 light:border-slate-200 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-2 border-b border-white/10 dark:border-white/10 light:border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-white dark:text-white light:text-slate-900 uppercase tracking-wider">
                      {isHindi ? 'सूचनाएं' : 'Notifications'}
                    </span>
                    {unreadCount > 0 && (
                      <span className="text-[10px] bg-[#F5B942]/20 text-[#F5B942] px-2 py-0.5 rounded-full font-semibold">
                        {unreadCount} {isHindi ? 'नई' : 'New'}
                      </span>
                    )}
                  </div>
                  <div className="divide-y divide-white/5 dark:divide-white/5 light:divide-slate-100 max-h-60 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-gray-400">
                        {isHindi ? 'कोई नई सूचना नहीं।' : 'No notifications yet.'}
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div key={n._id || n.id} className="p-3 hover:bg-white/5 transition-colors cursor-pointer text-left">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-semibold text-white dark:text-white light:text-slate-900 truncate">
                              {n.title}
                            </span>
                          </div>
                          <p className="text-xs text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-600 leading-relaxed">
                            {n.description || n.desc}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Authenticated User Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
                title="User Profile Menu"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full ring-2 ring-[#F5B942] overflow-hidden bg-[#0B1725] shrink-0 shadow-sm">
                  <img
                    src={profilePhoto}
                    alt={displayName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/assets/user-avatar.png';
                    }}
                  />
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-xs sm:text-sm font-bold text-white dark:text-white light:text-slate-900 leading-tight truncate max-w-[120px]">
                    {displayName}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-[#F5B942] font-semibold leading-none truncate max-w-[120px]">
                    {displayRole}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#D1D5DB] hidden sm:block" />
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#071827] dark:bg-[#071827] light:bg-white border border-[#F5B942]/30 dark:border-[#F5B942]/30 light:border-slate-200 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-2 border-b border-white/10 dark:border-white/10 light:border-slate-100 sm:hidden">
                    <span className="text-xs font-bold text-white dark:text-white light:text-slate-900 block truncate">
                      {displayName}
                    </span>
                    <span className="text-[10px] text-[#F5B942] block">
                      {displayRole}
                    </span>
                  </div>
                  <Link
                    to="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:bg-white/5 transition-colors text-left"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5 text-[#F5B942]" />
                    <span>{isHindi ? 'मेरा डैशबोर्ड' : 'My Dashboard'}</span>
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:bg-white/5 transition-colors text-left"
                  >
                    <User className="w-3.5 h-3.5 text-[#F5B942]" />
                    <span>{isHindi ? 'मेरी प्रोफाइल' : 'My Profile'}</span>
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:bg-white/5 transition-colors text-left"
                  >
                    <Settings className="w-3.5 h-3.5 text-gray-400" />
                    <span>{isHindi ? 'सेटिंग्स' : 'Settings'}</span>
                  </Link>
                  <div className="border-t border-white/10 dark:border-white/10 light:border-slate-100 my-1" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-red-400 hover:bg-red-500/10 transition-colors text-left cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{isHindi ? 'लॉगआउट' : 'Logout'}</span>
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          /* GUEST NAVBAR: Login & Sign Up buttons (Strictly NO user info, avatar, role, or notifications) */
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            <Link
              to="/login"
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg border border-white/20 hover:border-[#F5B942]/70 bg-white/5 hover:bg-white/10 text-white dark:text-white light:text-slate-900 text-xs sm:text-sm font-semibold transition-all duration-200"
            >
              {isHindi ? 'लॉग इन' : 'Login'}
            </Link>
            <Link
              to="/register"
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-[#F5B942] hover:bg-[#E9A52D] text-[#050D18] text-xs sm:text-sm font-bold shadow-md hover:shadow-[#F5B942]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              {isHindi ? 'साइन अप' : 'Sign Up'}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default LoginNavbar;
