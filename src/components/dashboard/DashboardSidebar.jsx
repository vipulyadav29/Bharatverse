import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  House,
  LayoutDashboard, 
  BookOpen, 
  MapPin, 
  Shield, 
  Landmark, 
  Gamepad2, 
  Trophy, 
  User, 
  Settings, 
  LogOut, 
  X,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getProfileImageUrl } from '../../utils/imageUrl';

const navItems = [
  { key: 'home', name: 'Home', path: '/', icon: House },
  { key: 'dashboard', name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { key: 'learnHistory', name: 'Learn History', path: '/learn-history', icon: BookOpen },
  { key: 'exploreBharat', name: 'Explore Bharat', path: '/explore-bharat', icon: MapPin },
  { key: 'bharatQuest', name: 'BharatQuest', path: '/bharatquest', icon: Shield },
  { key: 'cultureCraft', name: 'CultureCraft', path: '/culturecraft', icon: Landmark },
  { key: 'bharatGames', name: 'Bharat Games', path: '/bharat-games', icon: Gamepad2 },
  { key: 'achievements', name: 'Achievements', path: '/achievements', icon: Trophy },
  { key: 'profile', name: 'My Profile', path: '/profile', icon: User },
  { key: 'settings', name: 'Settings', path: '/settings', icon: Settings },
];

const DashboardSidebar = ({ isOpen, onClose, className = '' }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-60 sm:w-64 lg:w-[210px] shrink-0 bg-[#050D18]/95 backdrop-blur-xl border-r border-white/10 flex flex-col justify-between p-3.5 transition-transform duration-300 ease-in-out select-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${className}`}
      >
        {/* Top: Mobile close header */}
        <div className="flex items-center justify-between lg:hidden pb-3 mb-2 border-b border-white/10">
          <span className="text-xs font-bold text-white tracking-wider uppercase flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
            Navigation
          </span>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Profile Section in Sidebar */}
        <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/10 mb-2.5 shrink-0">
          <div className="w-8 h-8 rounded-full border border-[#F5B942]/60 overflow-hidden bg-[#071827] flex items-center justify-center shrink-0">
            <img
              src={getProfileImageUrl(user?.profilePhoto || user?.profileImage)}
              alt={user?.fullName || 'User'}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/assets/user-avatar.png';
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col min-w-0 text-left">
            <span className="text-xs font-bold text-white truncate max-w-[125px]">
              {user?.fullName || 'Bharat Explorer'}
            </span>
            <span className="text-[10px] text-[#F5B942] truncate font-medium">
              {user?.role ? (user.role.charAt(0).toUpperCase() + user.role.slice(1)) : 'Student'}
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto pr-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/'}
                onClick={() => onClose && onClose()}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow-[0_4px_16px_rgba(245,185,66,0.3)] font-bold'
                      : 'text-gray-300 hover:text-white hover:bg-white/5 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/5'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-[#050D18]' : 'text-gray-400 group-hover:text-[#F5B942]'
                      }`}
                    />
                    <span className="truncate">{t(`nav.${item.key}`, item.name)}</span>
                  </>
                )}
              </NavLink>
            );
          })}

          {/* 10. Logout Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors group cursor-pointer"
            >
              <LogOut className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-red-400 group-hover:scale-110 transition-transform" />
              <span>{t('nav.logout', 'Logout')}</span>
            </button>
          </div>
        </nav>

        {/* Bottom Decorative Heritage Badge */}
        <div className="pt-4 border-t border-white/10">
          <div className="p-3 rounded-xl bg-gradient-to-br from-[#071827] to-[#050D18] border border-[#F5B942]/30 shadow-inner text-left">
            <p className="font-script text-xs sm:text-sm text-[#F5B942] tracking-wide leading-tight">
              History • Heroes • Heritage
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5">
              All in One Cultural Universe
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
