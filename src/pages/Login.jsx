import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginNavbar from '../components/login/LoginNavbar';
import LoginSidebar from '../components/login/LoginSidebar';
import LoginIntro from '../components/login/LoginIntro';
import LoginForm from '../components/login/LoginForm';
import LoginInfoPanel from '../components/login/LoginInfoPanel';

const Login = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // If already authenticated, redirect to destination or /dashboard
  useEffect(() => {
    if (!loading && isAuthenticated) {
      const targetFrom = location.state?.from;
      let dest = '/dashboard';
      if (typeof targetFrom === 'string') {
        dest = targetFrom;
      } else if (targetFrom?.pathname) {
        dest = `${targetFrom.pathname}${targetFrom.search || ''}${targetFrom.hash || ''}`;
      }
      navigate(dest, { replace: true });
    }
  }, [isAuthenticated, loading, navigate, location.state]);

  return (
    <div className="min-h-screen w-full bg-[#050D18] text-white flex flex-col overflow-x-hidden relative selection:bg-[#F5B942]/30 selection:text-[#F5B942]">
      {/* 1. Top Navigation Bar */}
      <LoginNavbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Layout Container with Sidebar + Content */}
      <div className="flex-1 flex w-full relative">
        {/* 2. Left Sidebar */}
        <LoginSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* 3. Main Page Canvas with Panoramic Heritage Background */}
        <main 
          className="flex-1 w-full relative min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8 xl:p-10 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(5, 13, 24, 0.88) 0%, rgba(5, 13, 24, 0.72) 50%, rgba(5, 13, 24, 0.85) 100%), url('/assets/hero-temple-bg.png')`,
          }}
        >
          {/* Subtle Ambient Vignette */}
          <div className="absolute inset-0 bg-radial from-transparent via-[#050D18]/40 to-[#050D18]/90 pointer-events-none" />

          {/* 3-Column Content Layout (Intro, Form, InfoPanel) */}
          <div className="relative z-10 w-full max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 xl:gap-8 items-center justify-center">
            
            {/* Col 1: Left Introduction Section (4 cols on lg/xl) */}
            <div className="hidden lg:flex lg:col-span-4 xl:col-span-4 flex-col justify-center h-full">
              <LoginIntro />
            </div>

            {/* Col 2: Center Login Form Card (5 cols on lg, 4.5 cols on xl) */}
            <div className="col-span-1 lg:col-span-4 xl:col-span-4 flex justify-center items-center w-full">
              <LoginForm />
            </div>

            {/* Col 3: Right Information Panel (4 cols on lg/xl) */}
            <div className="hidden lg:flex lg:col-span-4 xl:col-span-4 flex-col justify-center h-full">
              <LoginInfoPanel />
            </div>

            {/* Mobile / Tablet Fallback for Intro & Info: displayed cleanly below login card on small screens */}
            <div className="flex flex-col gap-6 lg:hidden w-full max-w-md mx-auto mt-4">
              <LoginIntro />
              <LoginInfoPanel />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Login;
