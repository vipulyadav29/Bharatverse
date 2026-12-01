import React from 'react';
import { LayoutDashboard, Trophy, BookOpen, Bookmark, Settings } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'learning', label: 'Learning Progress', icon: BookOpen },
  { id: 'saved', label: 'Saved Items', icon: Bookmark },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const ProfileNavTabs = ({ activeTab, onSelectTab }) => {
  const { t } = useLanguage();

  return (
    <div className="flex items-center gap-2 overflow-x-auto border-b border-white/10 pb-2 scrollbar-none text-left">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        const label = t(`profile.tabs.${tab.id}`, tab.label);

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
              isActive
                ? 'bg-gradient-to-r from-[#F5B942] to-amber-500 text-black shadow-lg shadow-[#F5B942]/20 font-bold scale-[1.02]'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#F5B942]'}`} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ProfileNavTabs;
