import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { Bell, Sun, Moon, ShieldCheck } from 'lucide-react';

export const Header: React.FC = () => {
  const { isDarkMode, toggleDarkMode, metrics, setSelectedTab } = useAdmin();
  const alertCount = metrics.pendingPartnersCount + metrics.activeDisputesCount;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8 py-3.5 bg-[#FEF7F6]/90 dark:bg-[#181212]/90 backdrop-blur-md border-b border-[#F4DDDB] dark:border-[#4D3F3E] transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6] shadow-sm">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[#7D7575] dark:text-[#A09392]">
            Enterprise Console
          </span>
          <h1 className="text-lg sm:text-xl font-extrabold text-[#201A1A] dark:text-[#F0E5E4] tracking-tight leading-tight">
            Dooars Daily Basket
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Dark / Light Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="w-10 h-10 rounded-full bg-white dark:bg-[#221A1A] border border-[#F4DDDB] dark:border-[#4D3F3E] flex items-center justify-center text-[#201A1A] dark:text-[#F0E5E4] hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424] transition-all active:scale-95 shadow-sm"
          title="Toggle Dark Theme"
          aria-label="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-[#7D7575]" />}
        </button>

        {/* Notifications & System Alerts */}
        <button
          onClick={() => setSelectedTab('settings')}
          className="relative w-10 h-10 rounded-full bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#410002] dark:text-[#FFDAD6] hover:opacity-90 active:scale-95 transition-all shadow-sm"
          title="Notifications & Settings"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          {alertCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#B71C1C] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#FEF7F6] dark:ring-[#181212] animate-pulse">
              {alertCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
