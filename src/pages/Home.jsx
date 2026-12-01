import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeatureCards from '../components/FeatureCards';
import PlatformFeatures from '../components/PlatformFeatures';
import SearchModal from '../components/SearchModal';
import VideoModal from '../components/landing/VideoModal';
import Footer from '../components/Footer';

const Home = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050D18] text-white flex flex-col justify-between overflow-x-hidden selection:bg-[#F5B942]/30 selection:text-[#F5B942]">
      {/* 1. Sticky Navigation Bar */}
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      {/* 2. Main Landing Page Sections */}
      <main className="flex-1 flex flex-col w-full">
        {/* Cinematic Hero Section */}
        <Hero onOpenVideo={() => setVideoOpen(true)} />

        {/* 5 Feature Cards */}
        <FeatureCards />

        {/* Bottom Platform Features Strip */}
        <PlatformFeatures />
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Interactive Modals */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
};

export default Home;
