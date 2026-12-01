import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import historyApi from '../services/historyApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getStoredToken } from '../services/dashboardApi';
import { catalogByPeriod } from '../data/catalog/index.js';
import { getTranslatedPeriod } from '../utils/dynamicTranslations';

// Subcomponents
import HistoricalTopNav from '../components/history-details/HistoricalTopNav';
import HistoricalHero from '../components/history-details/HistoricalHero';
import SectionNav from '../components/history-details/SectionNav';
import OverviewSection from '../components/history-details/OverviewSection';
import GeographySitesSection from '../components/history-details/GeographySitesSection';
import PoliticalSystemSection from '../components/history-details/PoliticalSystemSection';
import SocietyCultureSection from '../components/history-details/SocietyCultureSection';
import ArtArchitectureSection from '../components/history-details/ArtArchitectureSection';
import ScienceTechnologySection from '../components/history-details/ScienceTechnologySection';
import TimelineEventsSection from '../components/history-details/TimelineEventsSection';
import PersonalitiesArtifactsSection from '../components/history-details/PersonalitiesArtifactsSection';
import InterestingFactsSection from '../components/history-details/InterestingFactsSection';
import HistoricalGallerySection from '../components/history-details/HistoricalGallerySection';
import HistoricalQuizSection from '../components/history-details/HistoricalQuizSection';
import ReferencesSourcesSection from '../components/history-details/ReferencesSourcesSection';
import PeriodNavigationSection from '../components/history-details/PeriodNavigationSection';
import LightboxModal from '../components/history-details/LightboxModal';

import { Loader2, AlertCircle, ArrowLeft, Bookmark } from 'lucide-react';

const timelineListFallback = [
  { title: 'Indus Valley Civilization', slug: 'indus-valley-civilization', periodId: 'indus-valley', dateRange: '3300–1300 BCE' },
  { title: 'Vedic Period', slug: 'vedic-period', periodId: 'vedic-period', dateRange: '1500–600 BCE' },
  { title: 'Mahajanapadas & Magadha', slug: 'mahajanapadas', periodId: 'mahajanapadas', dateRange: '600–321 BCE' },
  { title: 'Maurya Empire', slug: 'maurya-empire', periodId: 'maurya-empire', dateRange: '322–185 BCE' },
  { title: 'Gupta Empire (Golden Age)', slug: 'gupta-empire', periodId: 'gupta-empire', dateRange: '320–550 CE' },
  { title: 'Delhi Sultanate', slug: 'delhi-sultanate', periodId: 'delhi-sultanate', dateRange: '1206–1526 CE' },
  { title: 'Mughal Empire', slug: 'mughal-empire', periodId: 'mughal-empire', dateRange: '1526–1857 CE' },
  { title: 'Maratha Empire', slug: 'maratha-empire', periodId: 'maratha-empire', dateRange: '1674–1818 CE' },
  { title: 'Indian Freedom Struggle', slug: 'freedom-struggle', periodId: 'freedom-struggle', dateRange: '1857–1947 CE' },
  { title: 'Modern India & Republic', slug: 'modern-india', periodId: 'modern-india', dateRange: '1947 CE – Present' },
];

const getFallbackBySlug = (raw) => {
  if (!raw) return catalogByPeriod['indus-valley-civilization'];
  const clean = String(raw).toLowerCase().trim();
  if (clean.includes('gupta')) return catalogByPeriod['gupta-empire'];
  if (clean.includes('vedic')) return catalogByPeriod['vedic-period'];
  if (clean.includes('indus') || clean.includes('harapp')) return catalogByPeriod['indus-valley-civilization'];
  if (clean.includes('mahajanapada')) return catalogByPeriod['mahajanapadas'];
  if (clean.includes('maurya')) return catalogByPeriod['maurya-empire'];
  if (clean.includes('delhi') || clean.includes('sultanate')) return catalogByPeriod['delhi-sultanate'];
  if (clean.includes('mughal')) return catalogByPeriod['mughal-empire'];
  if (clean.includes('maratha') || clean.includes('shivaji')) return catalogByPeriod['maratha-empire'];
  if (clean.includes('freedom') || clean.includes('independence')) return catalogByPeriod['freedom-struggle'];
  if (clean.includes('modern') || clean.includes('republic')) return catalogByPeriod['modern-india'];
  return catalogByPeriod[clean] || catalogByPeriod['indus-valley-civilization'];
};

const sectionIds = [
  'overview',
  'geography',
  'political',
  'society',
  'art',
  'science',
  'timeline',
  'personalities',
  'facts',
  'gallery',
  'quiz',
  'sources',
];

const HistoricalDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isHindi } = useLanguage();
  const isAuthenticated = Boolean(user || getStoredToken());

  const [period, setPeriod] = useState(null);
  const [previousPeriod, setPreviousPeriod] = useState(null);
  const [nextPeriod, setNextPeriod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Scroll & Active Section tracking
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');

  // Bookmark & Share states
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Lightbox Modal state
  const [lightboxImage, setLightboxImage] = useState(null);

  // Fetch Period Details
  useEffect(() => {
    let isMounted = true;
    const fetchPeriod = async () => {
      setLoading(true);
      setError(null);
      try {
        const effectiveSlug = slug || 'indus-valley-civilization';
        let periodData = null;
        let prev = null;
        let next = null;

        try {
          const res = await historyApi.getPeriodBySlug(effectiveSlug);
          if (res?.success && res.data) {
            periodData = res.data;
            prev = res.previousPeriod || null;
            next = res.nextPeriod || null;
          }
        } catch (apiErr) {
          console.warn('[HistoricalDetails] API fetch failed, activating authentic catalog fallback:', apiErr);
        }

        // If API did not return data, fall back to our verified archaeological catalog
        if (!periodData) {
          periodData = getFallbackBySlug(effectiveSlug);
          const currentIndex = timelineListFallback.findIndex(
            (p) => p.slug === periodData?.slug || p.periodId === periodData?.periodId || effectiveSlug.includes(p.periodId)
          );
          if (currentIndex > 0) {
            prev = timelineListFallback[currentIndex - 1];
          }
          if (currentIndex >= 0 && currentIndex < timelineListFallback.length - 1) {
            next = timelineListFallback[currentIndex + 1];
          }
        }

        if (isMounted) {
          if (periodData) {
            setPeriod(periodData);
            setPreviousPeriod(prev);
            setNextPeriod(next);
            setError(null);

            // Fetch bookmark status if authenticated
            if (isAuthenticated) {
              historyApi
                .getPeriodBookmarkStatus(effectiveSlug)
                .then((bRes) => {
                  if (isMounted && bRes?.success) {
                    setIsBookmarked(bRes.bookmarked);
                  }
                })
                .catch(() => {});
            }
          } else {
            setError('Historical period dossier not found.');
          }
        }
      } catch (err) {
        if (isMounted) {
          console.error('[HistoricalDetails] Error loading period:', err);
          const fallback = getFallbackBySlug(slug);
          if (fallback) {
            setPeriod(fallback);
            setError(null);
          } else {
            setError(err.message || 'Unable to load archaeological record.');
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPeriod();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      isMounted = false;
    };
  }, [slug, isAuthenticated]);

  // Track Scroll Progress & Active Section
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (currentScroll / totalHeight) * 100));
        setScrollProgress(progress);
      }

      // Check which section is in view
      // 52px (top nav) + 46px (jump to bar) + 20px threshold = 118px
      const scrollPosition = currentScroll + 118;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show Toast Helper
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Toggle Bookmark
  const handleToggleBookmark = async () => {
    if (!isAuthenticated) {
      showToast('Sign in required to save epochs to your personal bookmarks.');
      return;
    }

    try {
      const effectiveSlug = slug || 'indus-valley-civilization';
      const res = await historyApi.togglePeriodBookmark(effectiveSlug);
      if (res?.success) {
        setIsBookmarked(res.bookmarked);
        showToast(res.message || (res.bookmarked ? 'Saved to bookmarks' : 'Removed from bookmarks'));
      }
    } catch (_err) {
      showToast('Failed to update bookmark status.');
    }
  };

  // Share Link
  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setShareCopied(true);
      showToast('Link to this historical dossier copied to clipboard!');
      setTimeout(() => setShareCopied(false), 3000);
    } catch (_e) {
      showToast('Share link ready: ' + window.location.href);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="w-full min-h-screen bg-[#050D18] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="relative mb-4">
          <div className="w-16 h-16 rounded-full border-2 border-[#F5B942]/30 border-t-[#F5B942] animate-spin" />
          <Loader2 className="w-8 h-8 text-[#F5B942] absolute inset-0 m-auto animate-pulse" />
        </div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
          Unearthing Archaeological Dossier...
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 mt-1 font-mono">
          Retrieving verified excavation data from the BharatVerse archives.
        </p>
      </div>
    );
  }

  // Error State
  if (error || !period) {
    return (
      <div className="w-full min-h-screen bg-[#050D18] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="p-4 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 mb-4">
          <AlertCircle className="w-10 h-10" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight mb-2">
          Historical Dossier Unavailable
        </h2>
        <p className="text-sm text-gray-300 max-w-md mx-auto mb-6">
          {error || 'The requested historical period could not be located in our repository.'}
        </p>
        <button
          type="button"
          onClick={() => navigate('/learn-history')}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F5B942] text-[#050D18] font-bold text-sm shadow-[0_0_20px_rgba(245,185,66,0.3)] hover:scale-105 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Indian History Timeline</span>
        </button>
      </div>
    );
  }

  const displayPeriod = getTranslatedPeriod(period, isHindi);

  return (
    <div className="w-full min-h-screen bg-[#030712] text-gray-100 selection:bg-[#F5B942]/30 selection:text-white font-sans relative">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-[#091b30] border border-[#F5B942] text-white shadow-[0_0_24px_rgba(245,185,66,0.3)] text-xs sm:text-sm font-semibold flex items-center gap-2.5 animate-fadeIn">
          <Bookmark className="w-4 h-4 text-[#F5B942] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Global Header / Top Floating Utility Bar (Sticky top-0 z-40) */}
      <HistoricalTopNav
        scrollProgress={scrollProgress}
        isBookmarked={isBookmarked}
        onToggleBookmark={handleToggleBookmark}
        onShare={handleShare}
        shareCopied={shareCopied}
      />

      {/* 2. Sticky JUMP TO Navigation Bar (Sticky top-[52px] z-30 at the very top of the page, directly below navbar and before hero) */}
      <SectionNav
        activeSection={activeSection}
        onSelectSection={(id) => setActiveSection(id)}
        hasTopNav={true}
      />

      {/* 3. Page Title and Hero / Archaeological Banner Section */}
      <HistoricalHero period={displayPeriod} />

      {/* 4. Main Content Container for all Historical Sections */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
        {/* Section 1: Overview */}
        <OverviewSection
          overview={displayPeriod.overview}
          periodTitle={displayPeriod.title}
          onOpenImage={(img) => setLightboxImage(img)}
        />

        {/* Section 2: Geography & Major Sites */}
        <GeographySitesSection
          sites={displayPeriod.geography?.locations || displayPeriod.geography?.sites || []}
          regionDescription={displayPeriod.geography?.regionDescription}
          periodTitle={displayPeriod.title}
        />

        {/* Section 3: Political System & Administration */}
        <PoliticalSystemSection
          politicalSystem={displayPeriod.politicalSystem}
          periodTitle={displayPeriod.title}
        />

        {/* Section 4: Society, Culture & Beliefs */}
        <SocietyCultureSection
          societyCulture={displayPeriod.societyCulture}
          periodTitle={displayPeriod.title}
        />

        {/* Section 5: Art, Architecture & Craft */}
        <ArtArchitectureSection
          artArchitecture={displayPeriod.artArchitecture}
          periodTitle={displayPeriod.title}
          onOpenImage={(img) => setLightboxImage(img)}
        />

        {/* Section 6: Science, Engineering & Technology */}
        <ScienceTechnologySection
          scienceTechnology={displayPeriod.scienceTechnology}
          periodTitle={displayPeriod.title}
        />

        {/* Section 7: Timeline of Important Events */}
        <TimelineEventsSection
          timelineEvents={displayPeriod.timelineEvents}
          periodTitle={displayPeriod.title}
        />

        {/* Section 8: Key Personalities, Pioneers & Relics */}
        <PersonalitiesArtifactsSection
          personalitiesAndArtifacts={displayPeriod.personalitiesAndArtifacts}
          periodTitle={displayPeriod.title}
        />

        {/* Section 9: Interesting Facts */}
        <InterestingFactsSection
          facts={displayPeriod.interestingFacts || []}
          periodTitle={displayPeriod.title}
        />

        {/* Section 10: Historical Gallery */}
        <HistoricalGallerySection
          gallery={displayPeriod.gallery || []}
          periodTitle={displayPeriod.title}
          onOpenImage={(img) => setLightboxImage(img)}
        />

        {/* Section 11: Interactive Knowledge Check Quiz */}
        <HistoricalQuizSection
          slug={slug || displayPeriod.slug || 'indus-valley-civilization'}
          periodTitle={displayPeriod.title}
          quizQuestions={displayPeriod.quiz || []}
          isAuthenticated={isAuthenticated}
          onQuizCompleted={(res) => {
            if (res?.xpAwarded > 0) {
              showToast(isHindi ? `शानदार! आपने +${res.xpAwarded} महारत अंक (XP) अर्जित किए!` : `Bravo! You earned +${res.xpAwarded} Mastery XP!`);
            }
          }}
        />

        {/* Section 12: Sources & Scholarly References */}
        <ReferencesSourcesSection
          references={displayPeriod.references}
          periodTitle={displayPeriod.title}
        />

        {/* Section 13: Previous / Next Period Navigation */}
        <PeriodNavigationSection
          previousPeriod={previousPeriod ? getTranslatedPeriod(previousPeriod, isHindi) : null}
          nextPeriod={nextPeriod ? getTranslatedPeriod(nextPeriod, isHindi) : null}
        />
      </main>


      {/* Lightbox Modal */}
      <LightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
};

export default HistoricalDetails;