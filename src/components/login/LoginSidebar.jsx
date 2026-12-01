import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Home, 
  LayoutDashboard,
  BookOpen, 
  MapPin, 
  Shield, 
  Landmark, 
  Gamepad2, 
  Trophy, 
  User, 
  X 
} from 'lucide-react';

const LoginSidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isHindi } = useLanguage();

  const sidebarLinks = [
    { name: isHindi ? 'होम' : 'Home', path: '/', icon: Home },
    { name: isHindi ? 'डैशबोर्ड' : 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: isHindi ? 'इतिहास जानें' : 'Learn History', path: '/learn-history', icon: BookOpen },
    { name: isHindi ? 'भारत का अन्वेषण' : 'Explore Bharat', path: '/explore-bharat', icon: MapPin },
    { name: isHindi ? 'भारतक्वेस्ट' : 'BharatQuest', path: '/bharatquest', icon: Shield },
    { name: isHindi ? 'कल्चरक्राफ्ट' : 'CultureCraft', path: '/culturecraft', icon: Landmark },
    { name: isHindi ? 'भारत खेल' : 'Bharat Games', path: '/bharat-games', icon: Gamepad2 },
    { name: isHindi ? 'उपलब्धियां' : 'Achievements', path: '/achievements', icon: Trophy },
    { name: isHindi ? 'प्रोफ़ाइल' : 'Profile', path: '/profile', icon: User },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden animate-in fade-in duration-200"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-60 sm:w-64 md:w-52 lg:w-60 bg-[#050D18]/90 backdrop-blur-lg border-r border-white/10 flex flex-col justify-between py-5 px-3 transition-transform duration-300 select-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col space-y-1">
          {/* Mobile Close Button */}
          <div className="flex items-center justify-between px-3 pb-3 md:hidden border-b border-white/10 mb-2">
            <span className="text-xs font-bold text-[#F5B942] uppercase tracking-wider">
              {isHindi ? 'नेविगेशन' : 'Navigation'}
            </span>
            <button 
              onClick={onClose}
              className="p-1 rounded-lg text-[#D1D5DB] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links list */}
          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={(e) => {
                  if (onClose) onClose();
                  if (!isAuthenticated && item.path !== '/') {
                    e.preventDefault();
                    navigate('/login', {
                      state: {
                        from: { pathname: item.path },
                        authRequired: true,
                        error: isHindi
                          ? "इस सुविधा का उपयोग करने के लिए कृपया साइन इन करें। भारत के इतिहास, संस्कृति और विरासत का अन्वेषण करने के लिए भारतवर्ष से जुड़ें।"
                          : "Please sign in to access this feature. Join BharatVerse to explore India's history, culture and heritage.",
                      },
                      replace: true,
                    });
                  }
                }}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 group relative ${
                    isActive
                      ? 'bg-[#F5B942]/15 text-[#F5B942] font-semibold border-l-4 border-[#F5B942] shadow-[0_0_15px_rgba(245,185,66,0.15)]'
                      : 'text-[#D1D5DB] hover:text-white hover:bg-white/5 hover:translate-x-0.5'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon 
                      className={`w-4.5 h-4.5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? 'text-[#F5B942]' : 'text-[#D1D5DB] group-hover:text-[#F5B942]'
                      }`} 
                    />
                    <span className="truncate">{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Bottom Decorative Heritage Badge / Quote */}
        <div className="pt-4 border-t border-white/10 px-3 text-left">
          <div className="p-3 rounded-xl bg-gradient-to-br from-[#071827] to-[#050D18] border border-[#F5B942]/20">
            <p className="font-script text-base text-[#F5B942] leading-tight">
              {isHindi ? 'इतिहास • महानायक • धरोहर' : 'History Heroes Heritage'}
            </p>
            <p className="text-[10px] text-[#9CA3AF] mt-0.5 font-medium">
              {isHindi ? 'सब कुछ एक ही स्थान पर' : 'All in One Place'}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default LoginSidebar;
