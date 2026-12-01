import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Sparkles, BookOpen, MapPin, Shield, Landmark, Gamepad2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { t, isHindi } = useLanguage();

  const searchItems = [
    {
      id: 1,
      title: isHindi ? 'इतिहास सीखें: समयरेखा एवं प्रश्नोत्तरी' : 'Learn History: Timelines & Quizzes',
      desc: isHindi ? 'प्राचीन, मध्यकालीन और आधुनिक भारतीय इतिहास मॉड्यूल' : 'Ancient, Medieval, and Modern Indian History modules',
      route: '/learn-history',
      icon: BookOpen,
      category: isHindi ? 'इतिहास' : 'History',
    },
    {
      id: 2,
      title: isHindi ? 'भारत अन्वेषण: इंटरएक्टिव धरोहर मानचित्र' : 'Explore Bharat: Interactive Heritage Map',
      desc: isHindi ? 'भारत के ऐतिहासिक स्मारक, यूनेस्को धरोहरें, किले और मंदिर' : 'Monuments, UNESCO sites, forts and temples of India',
      route: '/explore-bharat',
      icon: MapPin,
      category: isHindi ? 'अन्वेषण' : 'Exploration',
    },
    {
      id: 3,
      title: isHindi ? 'भारत-अभियान: एआई-संचालित ऐतिहासिक मिशन' : 'BharatQuest: AI-Powered Historical Missions',
      desc: isHindi ? 'नालंदा का खोया ग्रंथ और ऐतिहासिक अभियान' : 'The Lost Scroll of Nalanda and epic historical campaigns',
      route: '/bharatquest',
      icon: Shield,
      category: isHindi ? 'अभियान' : 'Quests',
    },
    {
      id: 4,
      title: isHindi ? 'संस्कृति निर्माण: प्राचीन सभ्यता निर्माता' : 'CultureCraft: Ancient Civilization Builder',
      desc: isHindi ? 'प्राचीन भारतीय साम्राज्यों का स्थापत्य और शासन प्रबंधन' : 'Design, govern, and flourish ancient Indian kingdoms',
      route: '/culturecraft',
      icon: Landmark,
      category: isHindi ? 'सिमुलेशन' : 'Simulations',
    },
    {
      id: 5,
      title: isHindi ? 'भारत खेल: पारंपरिक भारतीय बोर्ड खेल' : 'Bharat Games: Traditional Indian Board Games',
      desc: isHindi ? 'चतुरंग और पचीसी जैसे प्राचीन बौद्धिक खेल खेलें' : 'Play Chaturanga (ancestor of chess) and Pachisi',
      route: '/bharat-games',
      icon: Gamepad2,
      category: isHindi ? 'खेल' : 'Games',
    },
    {
      id: 6,
      title: isHindi ? 'सम्राट अशोक एवं मौर्य साम्राज्य' : 'Emperor Ashoka and the Mauryan Empire',
      desc: isHindi ? 'अशोक के शिलालेख, धम्म संदेश और पाटलिपुत्र का इतिहास' : 'Edicts of Ashoka, Dhamma, and Pataliputra history',
      route: '/history/maurya-empire',
      icon: BookOpen,
      category: isHindi ? 'इतिहास' : 'History',
    },
    {
      id: 7,
      title: isHindi ? 'हम्पी एवं विजयनगर साम्राज्य का स्थापत्य' : 'Hampi and Vijayanagara Architecture',
      desc: isHindi ? 'विशाल मंदिर परिसरों और तुंगभद्रा नदी घाटी का अन्वेषण' : 'Explore the magnificent ruins and temple complexes',
      route: '/explore-bharat',
      icon: MapPin,
      category: isHindi ? 'स्मारक' : 'Monuments',
    },
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredItems = query.trim() === ''
    ? searchItems.slice(0, 5)
    : searchItems.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.desc.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );

  const handleSelect = (route) => {
    onClose();
    navigate(route);
  };

  const popularTags = isHindi
    ? ['इतिहास', 'स्मारक', 'अभियान', 'संस्कृति', 'चतुरंग']
    : ['History', 'Monuments', 'Quests', 'CultureCraft', 'Chaturanga'];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-[#0B1725] border border-[#F5B942]/30 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden z-10"
        >
          {/* Search Header Bar */}
          <div className="flex items-center px-5 py-4 border-b border-[#F5B942]/20 bg-[#08121E]">
            <Search className="w-5 h-5 text-[#F5B942] mr-3 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder={isHindi ? "भारतीय इतिहास, स्मारक, अभियान, पारंपरिक खेल खोजें..." : "Search Indian history, monuments, quests, games..."}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-white placeholder-[#9CA3AF] text-base focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-gray-400 hover:text-white p-1 mr-1"
                aria-label="Clear query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-[#F5B942] p-1.5 rounded-lg border border-white/10 hover:border-[#F5B942]/40 transition-colors"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Filter Tags */}
          <div className="flex items-center gap-2 px-5 py-2.5 bg-[#050D18]/90 border-b border-white/5 overflow-x-auto text-xs">
            <span className="text-[#9CA3AF] shrink-0">{isHindi ? 'लोकप्रिय:' : 'Popular:'}</span>
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#F5B942]/15 text-[#D1D5DB] hover:text-[#F5B942] transition-colors shrink-0"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-3 space-y-1">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.route)}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-left transition-colors group border border-transparent hover:border-[#F5B942]/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#F5B942] shrink-0 group-hover:bg-[#F5B942]/10 group-hover:border-[#F5B942]/30 transition-colors">
                        <ItemIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm group-hover:text-[#F5B942] transition-colors flex items-center gap-2">
                          <span>{item.title}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-gray-300 font-normal">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-gray-400 text-xs mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-[#F5B942] group-hover:translate-x-1 transition-all shrink-0" />
                  </button>
                );
              })
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p className="text-sm">{isHindi ? 'कोई परिणाम नहीं मिला।' : 'No results found matching your search.'}</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SearchModal;
