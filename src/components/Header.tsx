import React from 'react';
import { Trophy, Compass, Landmark, Calendar, Sparkles } from 'lucide-react';
import { TabId } from '../types';

interface HeaderProps {
  currentTab: TabId;
  setCurrentTab: (tab: TabId) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab }) => {
  const tabs = [
    { id: 'home' as TabId, label: '개요 & 연대기', icon: Landmark },
    { id: 'timeline' as TabId, label: '역대 타임라인', icon: ClockIcon },
    { id: 'evolution' as TabId, label: '전술 & 포맷 진화', icon: Trophy },
    { id: 'future' as TabId, label: '2026 캐나다·멕시코·미국', icon: Calendar },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#062419]/90 backdrop-blur-md border-b border-emerald-800/40 px-4 py-3 md:px-8 shadow-xl">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* LOGO */}
        <div 
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
          id="header-logo-container"
        >
          <div className="bg-[#D4AF37] p-2 rounded-lg text-emerald-950 transition-transform duration-300 group-hover:scale-105 shadow-md shadow-emerald-950/50">
            <Trophy className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="font-sans font-extrabold text-xl tracking-tight text-white block">
              FIFA <span className="text-[#D4AF37] font-medium">World Cup</span>
            </span>
            <span className="font-mono text-[10px] uppercase text-[#D4AF37] tracking-[0.25em] font-bold block">
              Historical Museum
            </span>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex flex-wrap items-center justify-center gap-1 md:gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 select-none ${
                  isActive
                    ? 'bg-[#D4AF37] text-emerald-950 shadow-md transform -translate-y-0.5'
                    : 'text-white/80 hover:text-white hover:bg-emerald-900/40 hover:scale-[1.02]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* SPECIAL INTERACTIVE ACTION */}
        <button
          id="header-explore-archives-btn"
          onClick={() => setCurrentTab('archives-quiz')}
          className={`relative group overflow-hidden flex items-center gap-2 px-4 py-1.5 rounded-full outline-none font-sans font-bold text-xs border tracking-wider transition-all duration-300 ${
            currentTab === 'archives-quiz'
              ? 'bg-white text-emerald-950 border-white font-extrabold scale-105'
              : 'border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-emerald-950 shadow-lg'
          }`}
        >
          <div className="absolute inset-0 w-0 bg-white/10 transition-all duration-500 group-hover:w-full" />
          <Compass className="w-3.5 h-3.5" />
          <span>아카이브 퀴즈</span>
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      </div>
    </header>
  );
};

// Simple embedded layout component for Clock icon dynamically matching custom requirements
const ClockIcon = (props: React.SVGProps<SVGSVGElement> & { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={props.className}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
