import React, { useRef, useEffect, useState } from 'react';
import { Compass } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const sections = [
  { id: 'overview', key: 'overview', label: 'Overview' },
  { id: 'geography', key: 'geography', label: 'Geography & Sites' },
  { id: 'political', key: 'political', label: 'Political System' },
  { id: 'society', key: 'society', label: 'Society & Culture' },
  { id: 'art', key: 'art', label: 'Art & Architecture' },
  { id: 'science', key: 'science', label: 'Science & Tech' },
  { id: 'timeline', key: 'timeline', label: 'Chronology' },
  { id: 'personalities', key: 'personalities', label: 'Excavators & Relics' },
  { id: 'facts', key: 'facts', label: 'Historical Facts' },
  { id: 'gallery', key: 'gallery', label: 'Gallery' },
  { id: 'quiz', key: 'quiz', label: 'Knowledge Check' },
  { id: 'sources', key: 'sources', label: 'References' },
];

const SectionNav = ({ activeSection, onSelectSection }) => {
  const { t } = useLanguage();
  const scrollContainerRef = useRef(null);
  const activeBtnRef = useRef(null);
  const [stickyTop, setStickyTop] = useState(52);

  // Dynamically compute sticky top offset:
  // If global historical toolbar is visible, stick immediately below it.
  // If toolbar scrolls away or is absent, stick cleanly to the top of viewport (top: 0).
  useEffect(() => {
    const updateStickyTop = () => {
      const toolbar = document.getElementById('historical-toolbar');
      if (toolbar) {
        const rect = toolbar.getBoundingClientRect();
        if (rect.bottom > 0) {
          setStickyTop(Math.max(0, Math.round(rect.bottom)));
        } else {
          setStickyTop(0);
        }
      } else {
        setStickyTop(0);
      }
    };

    window.addEventListener('scroll', updateStickyTop, { passive: true });
    window.addEventListener('resize', updateStickyTop, { passive: true });
    updateStickyTop();

    return () => {
      window.removeEventListener('scroll', updateStickyTop);
      window.removeEventListener('resize', updateStickyTop);
    };
  }, []);

  // Smoothly center the active section button within horizontal scrollbar on mobile/tablets
  useEffect(() => {
    if (activeBtnRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const button = activeBtnRef.current;
      const containerRect = container.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();

      if (buttonRect.left < containerRect.left + 40 || buttonRect.right > containerRect.right - 40) {
        button.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    }
  }, [activeSection]);

  const scrollTo = (id) => {
    if (onSelectSection) onSelectSection(id);
    const element = document.getElementById(id);
    if (element) {
      // Offset matches sticky top + section nav height (~46px) + 12px breathing room
      const navOffset = stickyTop + 46 + 12;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav
      id="historical-jump-nav"
      aria-label="Historical Section Jump Navigation"
      style={{ top: `${stickyTop}px` }}
      className="sticky z-30 w-full min-h-[46px] bg-[#050D18] border-b border-[#F5B942]/20 px-3 sm:px-6 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.8)] transition-all flex items-center"
    >
      <div
        ref={scrollContainerRef}
        className="w-full max-w-7xl mx-auto flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none py-0.5"
      >
        {/* Prominent JUMP TO: Label */}
        <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#F5B942] pr-2.5 sm:pr-3 border-r border-[#F5B942]/30 shrink-0 font-mono select-none">
          <Compass className="w-3.5 h-3.5 text-[#F5B942] animate-pulse" />
          <span>{t('historyDetails.jumpTo', 'JUMP TO')}:</span>
        </div>

        {/* Section Navigation Buttons */}
        {sections.map((sec) => {
          const isActive = activeSection === sec.id;
          const displayLabel = t(`historyDetails.${sec.key}`, sec.label);
          return (
            <button
              key={sec.id}
              ref={isActive ? activeBtnRef : null}
              type="button"
              onClick={() => scrollTo(sec.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-[#F5B942] text-[#050D18] shadow-[0_0_14px_rgba(245,185,66,0.55)] font-bold scale-[1.02]'
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 hover:border-[#F5B942]/40'
              }`}
            >
              {displayLabel}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default SectionNav;
