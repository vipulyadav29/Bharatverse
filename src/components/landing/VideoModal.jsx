import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, AlertCircle, RotateCcw, Clock, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const VideoModal = ({ isOpen, onClose }) => {
  const { isHindi } = useLanguage();
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const modalRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const CHAPTERS = [
    { time: 0, label: '00:00', title: isHindi ? 'प्रस्तावना: मंदिर सूर्योदय' : 'Prologue: Temple Sunrise' },
    { time: 8, label: '00:08', title: isHindi ? 'इतिहास एवं राजवंश' : 'History & Dynasties' },
    { time: 18, label: '00:18', title: isHindi ? 'संस्कृति एवं शास्त्रीय कलाएँ' : 'Culture & Classical Arts' },
    { time: 28, label: '00:28', title: isHindi ? '३डी स्मारकों का अन्वेषण' : 'Explore 3D Monuments' },
    { time: 38, label: '00:38', title: isHindi ? 'चतुरंग एवं पचीसी' : 'Chaturanga & Pachisi' },
    { time: 48, label: '00:48', title: isHindi ? 'आपकी यात्रा आरंभ' : 'Your Journey Begins' },
  ];

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(60);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [activeChapter, setActiveChapter] = useState(0);

  // Handle Play / Pause
  const handlePlayToggle = useCallback(() => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch((err) => {
        console.warn('Playback resume prevented:', err);
      });
      if (audioRef.current && !isMuted) {
        audioRef.current.play().catch(() => {});
      }
    } else {
      videoRef.current.pause();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
  }, [isMuted]);

  // Handle Close & cleanup
  const handleClose = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    onClose();
  }, [onClose]);

  // Escape key handler & Scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === ' ' && e.target === modalRef.current) {
        e.preventDefault();
        handlePlayToggle();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Auto-focus the modal container for keyboard shortcuts
    if (modalRef.current) {
      modalRef.current.focus();
    }

    // Reset error state
    setHasError(false);
    setIsLoading(true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, handleClose, handlePlayToggle]);

  // Autoplay video on modal open
  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsLoading(false);
            if (audioRef.current && !isMuted) {
              audioRef.current.currentTime = 0;
              audioRef.current.play().catch(() => {});
            }
          })
          .catch((err) => {
            console.warn('Auto-playback requires user interaction or unmute:', err);
            // Some browsers require muted autoplay
            if (videoRef.current) {
              videoRef.current.muted = true;
              setIsMuted(true);
              videoRef.current.play().then(() => {
                setIsPlaying(true);
                setIsLoading(false);
              }).catch((e) => {
                console.error('Playback error:', e);
                setIsLoading(false);
              });
            }
          });
      }
    }
  }, [isOpen, isMuted]);

  // Video event handlers
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    setCurrentTime(current);

    // Sync audio if drift is more than 0.35s
    if (audioRef.current && Math.abs(audioRef.current.currentTime - current) > 0.35) {
      audioRef.current.currentTime = current;
    }

    // Update active chapter
    for (let i = CHAPTERS.length - 1; i >= 0; i--) {
      if (current >= CHAPTERS[i].time) {
        setActiveChapter(i);
        break;
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration || 60);
      setIsLoading(false);
    }
  };

  const handleVideoError = () => {
    setIsLoading(false);
    setHasError(true);
    setErrorMessage('Failed to load BharatVerse introduction video. Please check asset availability.');
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setIsLoading(false);
      }).catch(() => {
        setIsLoading(false);
      });
    }
  };

  const handleSeek = (newTime) => {
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      if (audioRef.current) {
        audioRef.current.currentTime = newTime;
      }
    }
  };

  const handleVolumeToggle = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    videoRef.current.muted = nextMuted;
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
      if (!nextMuted && isPlaying) {
        audioRef.current.play().catch(() => {});
      }
    }
  };

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      videoRef.current.muted = newVol === 0;
    }
    if (audioRef.current) {
      audioRef.current.volume = newVol;
      audioRef.current.muted = newVol === 0;
    }
    setIsMuted(newVol === 0);
  };

  const handleFullscreenToggle = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) {
      videoRef.current.webkitRequestFullscreen();
    } else if (videoRef.current.mozRequestFullScreen) {
      videoRef.current.mozRequestFullScreen();
    } else if (videoRef.current.msRequestFullscreen) {
      videoRef.current.msRequestFullscreen();
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
      >
        {/* Dark Cinematic Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          aria-hidden="true"
        />

        {/* Modal Window Container (~1100px desktop width) */}
        <motion.div
          id="bharatverse-video-modal"
          ref={modalRef}
          tabIndex={-1}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="video-modal-container relative w-full max-w-[1100px] bg-[#0A121E]/95 backdrop-blur-xl border border-[#F5B942]/40 rounded-2xl sm:rounded-3xl shadow-[0_0_60px_rgba(245,185,66,0.18)] overflow-hidden z-10 flex flex-col my-auto outline-none"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 sm:py-4 bg-[#070D16]/90 border-b border-[#F5B942]/20 select-none">
            {/* Left: BharatVerse Logo & Label */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#F5B942]/10 border border-[#F5B942]/30 flex items-center justify-center p-1.5 shadow-[0_0_12px_rgba(245,185,66,0.2)]">
                <img 
                  src="/assets/temple-logo.png" 
                  alt="BharatVerse Temple Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span id="video-modal-title" className="font-serif-title text-base sm:text-lg font-bold text-white tracking-wide">
                    Bharat<span className="text-[#F5B942]">Verse</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5B942]/15 border border-[#F5B942]/40 text-[#F5B942] text-[10px] sm:text-xs font-semibold tracking-wider">
                    <Sparkles className="w-2.5 h-2.5" />
                    {isHindi ? 'सिनेमैटिक परिचय' : 'CINEMATIC INTRODUCTION'}
                  </span>
                </div>
                <p className="text-xs text-[#9CA3AF] hidden sm:block">
                  {isHindi ? 'भारत की सभ्यताओं, कलाओं, चमत्कारों एवं खेलों की ६०-सेकंड की झलक' : "A 60-Second Journey Through India's Civilizations, Arts, Wonders & Games"}
                </p>
              </div>
            </div>

            {/* Right: Close Button */}
            <button
              onClick={handleClose}
              className="p-2 sm:p-2.5 rounded-xl text-[#9CA3AF] hover:text-[#F5B942] hover:bg-white/5 border border-white/10 hover:border-[#F5B942]/40 transition-all duration-200 cursor-pointer group"
              aria-label={isHindi ? "वीडियो बंद करें" : "Close introduction video"}
              title={isHindi ? "बंद करें (Esc)" : "Close (Esc)"}
            >
              <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
            </button>
          </div>

          {/* Video Player Display Area (16:9 Aspect Ratio) */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden group">
            {/* Fallback & Error State */}
            {hasError ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#070D16]">
                <AlertCircle className="w-12 h-12 text-[#F5B942] mb-3 animate-pulse" />
                <h4 className="text-lg font-bold text-white mb-2">{isHindi ? 'वीडियो अनुपलब्ध' : 'Video Unavailable'}</h4>
                <p className="text-sm text-[#9CA3AF] max-w-md mb-5">{errorMessage}</p>
                <button
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5B942] text-[#050D18] font-bold text-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(245,185,66,0.4)]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{isHindi ? 'पुनः प्रयास करें' : 'Retry Playback'}</span>
                </button>
              </div>
            ) : (
              <>
                {/* HTML5 Native Video Element */}
                <video
                  ref={videoRef}
                  src="/videos/bharatverse-intro.mp4"
                  poster="/assets/bharatverse-video-poster.jpg"
                  controls
                  playsInline
                  preload="metadata"
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onWaiting={() => setIsLoading(true)}
                  onPlaying={() => {
                    setIsLoading(false);
                    setIsPlaying(true);
                  }}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => {
                    setIsPlaying(false);
                    if (audioRef.current) audioRef.current.pause();
                  }}
                  onError={handleVideoError}
                  className="w-full h-full object-contain bg-black"
                />

                {/* Synchronized Ambient Heritage Audio Track */}
                <audio
                  ref={audioRef}
                  src="/audio/bharatverse-cinematic-theme.wav"
                  preload="auto"
                />

                {/* Loading Spinner Indicator */}
                {isLoading && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-none">
                    <div className="w-12 h-12 rounded-full border-3 border-[#F5B942]/20 border-t-[#F5B942] animate-spin mb-3 shadow-[0_0_20px_rgba(245,185,66,0.3)]" />
                    <span className="text-xs font-semibold text-[#F5B942] tracking-wider uppercase">Loading Cinematic Experience...</span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Interactive Chapter Quick Jumps */}
          <div className="px-4 sm:px-7 py-3 bg-[#070D16]/95 border-t border-[#F5B942]/15 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-[11px] font-bold text-[#F5B942] uppercase tracking-wider whitespace-nowrap flex items-center gap-1 pl-1">
              <Clock className="w-3.5 h-3.5" /> Chapters:
            </span>
            <div className="flex items-center gap-2">
              {CHAPTERS.map((ch, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSeek(ch.time)}
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#F5B942] text-[#050D18] font-bold shadow-[0_0_12px_rgba(245,185,66,0.4)] scale-102'
                        : 'bg-white/5 hover:bg-white/10 text-[#D1D5DB] border border-white/5 hover:border-[#F5B942]/30'
                    }`}
                  >
                    <span className={isActive ? 'text-[#050D18]' : 'text-[#F5B942]'}>{ch.label}</span>
                    <span>{ch.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Information Panel */}
          <div className="px-5 sm:px-7 py-4 sm:py-5 bg-[#050A12] border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-bold text-[#F5B942] uppercase tracking-widest">
                  CINEMATIC INTRODUCTION
                </span>
                <span className="text-[#6B7280]">•</span>
                <span className="text-xs text-[#9CA3AF]">60 Seconds Official Showcase</span>
              </div>
              <h3 className="font-serif-title text-base sm:text-lg font-bold text-white">
                BharatVerse – Discover India's Timeless Heritage
              </h3>
              <p className="text-xs sm:text-sm text-[#D1D5DB] mt-0.5">
                Explore the civilizations, monuments, culture and traditions that shaped India.
              </p>
            </div>

            {/* Quick action button inside modal */}
            <div className="flex items-center gap-2 self-start sm:self-center shrink-0 pt-1 sm:pt-0">
              <a
                href="/register"
                onClick={handleClose}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs sm:text-sm shadow-[0_0_15px_rgba(245,185,66,0.3)] hover:scale-102 transition-transform"
              >
                <span>Start Journey</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default VideoModal;
