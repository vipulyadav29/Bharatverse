import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, MapPin, Shield, Landmark, Gamepad2, Lock, UserPlus, Compass, Sparkles, User, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { getProfileImageUrl } from '../utils/imageUrl';

const iconMap = {
  BookOpen,
  MapPin,
  Shield,
  Landmark,
  Gamepad2,
  Lock,
  UserPlus,
  Compass,
  User,
};

const PlaceholderPage = ({ title, subtitle, icon = 'Compass' }) => {
  const IconComponent = iconMap[icon] || Compass;
  const { user } = useAuth();
  const isProfile = icon === 'User' || (title && title.toLowerCase().includes('profile'));
  const profilePhoto = getProfileImageUrl(user?.profileImage);
  const displayName = user?.fullName || user?.username || 'Bharat Explorer';

  return (
    <div className="min-h-screen bg-[#050D18] text-white flex flex-col justify-between relative overflow-hidden font-body">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F5B942]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="w-full border-b border-[#F5B942]/15 bg-[#050D18]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/assets/temple-logo.png" 
              alt="BharatVerse Logo" 
              className="w-8 h-8 object-contain transition-transform group-hover:scale-110" 
            />
            <span className="font-display font-bold text-2xl tracking-wider">
              <span className="text-white">Bharat</span>
              <span className="text-[#F5B942]">Verse</span>
            </span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#F5B942]/40 text-[#F5B942] hover:bg-[#F5B942]/10 transition-colors text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Landing Page</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-lg w-full bg-[#0B1725]/80 border border-[#F5B942]/30 rounded-2xl p-8 md:p-10 text-center shadow-2xl relative backdrop-blur-xl"
        >
          {isProfile && user ? (
            <div className="w-24 h-24 mx-auto mb-5 rounded-full border-2 border-[#F5B942] p-1 bg-[#050D18] shadow-[0_0_30px_rgba(245,185,66,0.3)] overflow-hidden">
              <img
                src={profilePhoto}
                alt={displayName}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/assets/user-avatar.png';
                }}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          ) : (
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#F5B942]/20 to-[#E9A52D]/5 border border-[#F5B942]/40 flex items-center justify-center shadow-[0_0_30px_rgba(245,185,66,0.2)]">
              <IconComponent className="w-10 h-10 text-[#F5B942]" />
            </div>
          )}

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-semibold mb-4 tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isProfile && user ? 'Authenticated Heritage Profile' : 'Phase 2 Upcoming Module'}</span>
          </div>

          <h1 className="font-serif-title text-3xl font-bold text-white mb-3">
            {isProfile && user ? displayName : title}
          </h1>

          <p className="text-[#D1D5DB] text-sm md:text-base leading-relaxed mb-4">
            {isProfile && user ? `${user.email} • ${user.role ? (user.role.charAt(0).toUpperCase() + user.role.slice(1)) : 'Student'} (${user.interest || 'Indian History'})` : subtitle}
          </p>

          <div className="p-4 rounded-xl bg-[#050D18]/70 border border-white/5 mb-8 text-xs text-[#9CA3AF]">
            This module is reserved for Phase 2 development. For Phase 1 evaluation, explore the primary BharatVerse landing page.
          </div>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-sm tracking-wide shadow-lg hover:shadow-[#F5B942]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to BharatVerse Home</span>
          </Link>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-6 text-center text-xs text-[#9CA3AF]">
        BharatVerse MCA Semester Project © {new Date().getFullYear()} — Indian Heritage & Civilization Platform
      </footer>
    </div>
  );
};

export default PlaceholderPage;
