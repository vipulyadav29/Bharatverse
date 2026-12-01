import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginNavbar from '../components/login/LoginNavbar';
import RegisterSidebar from '../components/register/RegisterSidebar';
import RegisterIntro from '../components/register/RegisterIntro';
import RegisterForm from '../components/register/RegisterForm';
import RegisterInfoPanel from '../components/register/RegisterInfoPanel';

const Register = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  // If already authenticated, redirect to /dashboard
  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  return (
    <div className="min-h-screen w-full bg-[#050D18] text-white flex flex-col overflow-x-hidden relative selection:bg-[#F5B942]/30 selection:text-[#F5B942]">
      {/* 1. Top Navigation Bar */}
      <LoginNavbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Layout Container with Sidebar + Content */}
      <div className="flex-1 flex w-full relative">
        {/* 2. Left Sidebar */}
        <RegisterSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* 3. Main Page Canvas with Panoramic Heritage Background */}
        <main 
          className="flex-1 w-full relative min-h-[calc(100vh-4rem)] flex items-center justify-center p-2 sm:p-4 lg:p-4 xl:p-6 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(5, 13, 24, 0.88) 0%, rgba(5, 13, 24, 0.72) 50%, rgba(5, 13, 24, 0.85) 100%), url('/assets/hero-temple-bg.png')`,
          }}
        >
          {/* Subtle Ambient Radial Vignette */}
          <div className="absolute inset-0 bg-radial from-transparent via-[#050D18]/40 to-[#050D18]/90 pointer-events-none" />

          {/* 3-Column Content Layout (Intro, Registration Form, InfoPanel) */}
          <div className="relative z-10 w-full max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 xl:gap-6 items-center justify-center py-2 sm:py-3">
            
            {/* Col 1: Left Introduction Section (3.5 cols on lg/xl) */}
            <div className="hidden lg:flex lg:col-span-3 xl:col-span-3 flex-col justify-center h-full">
              <RegisterIntro />
            </div>

            {/* Col 2: Center Registration Form Card (5.5 cols on lg, 5.5 cols on xl) */}
            <div className="col-span-1 lg:col-span-5 xl:col-span-5 flex justify-center items-center w-full">
              <RegisterForm />
            </div>

            {/* Col 3: Right Information Panel (3.5 cols on lg/xl) */}
            <div className="hidden lg:flex lg:col-span-4 xl:col-span-4 flex-col justify-center h-full">
              <RegisterInfoPanel />
            </div>

            {/* Mobile / Tablet Fallback for Intro & Info: displayed cleanly below form on small screens */}
            <div className="flex flex-col gap-6 lg:hidden w-full max-w-lg mx-auto mt-4">
              <RegisterIntro />
              <RegisterInfoPanel />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Register;
