import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { StatusBadge } from '../components/StatusBadge';
import { User, Moon, Sun, MapPin, Database, LogOut, CheckCircle2 } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, isDarkMode, toggleDarkMode, logout } = useAdmin();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div>
        <h2 className="text-xl font-bold text-[#201A1A] dark:text-[#F0E5E4]">
          Super Admin Profile & Preferences
        </h2>
        <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
          Identity, Security Credentials, Hub Nodes & Theme Settings
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-5 sm:p-6 shadow-sm flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6] flex-shrink-0 shadow-inner">
          <User className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
            {user?.name || 'Rajeeb Kerketta'}
          </h3>
          <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
            {user?.email || 'admin@dooarsbasket.com'}
          </p>
          <StatusBadge statusText="SUPER_ADMIN • VERIFIED" variant="success" />
        </div>
      </div>

      {/* Platform Configurations */}
      <div className="bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-5 sm:p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
          Platform Preferences
        </h3>

        <div className="flex items-center justify-between py-2 border-b border-[#F4DDDB] dark:border-[#4D3F3E]">
          <div className="flex items-center gap-3">
            {isDarkMode ? <Moon className="w-5 h-5 text-amber-400" /> : <Sun className="w-5 h-5 text-[#B71C1C]" />}
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Dark Theme Mode
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Toggle high-density contrast theme
              </p>
            </div>
          </div>
          <button
            onClick={toggleDarkMode}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              isDarkMode ? 'bg-[#B71C1C]' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                isDarkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between py-2 border-b border-[#F4DDDB] dark:border-[#4D3F3E]">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#B71C1C]" />
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Operational Market Hubs
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Madarihat, Birpara, Alipurduar, Hasimara & Siliguri
              </p>
            </div>
          </div>
          <StatusBadge statusText="5 HUBS ONLINE" variant="success" />
        </div>

        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5 text-sky-600" />
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Cloud Ledger Sync
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Asia-Southeast1 (Mumbai/Kolkata Node)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-sky-600">
            <CheckCircle2 className="w-4 h-4" />
            <span>CONNECTED</span>
          </div>
        </div>
      </div>

      {/* Sign Out Action */}
      <button
        onClick={logout}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] hover:opacity-90 text-[#410002] dark:text-[#FFDAD6] font-bold text-xs shadow-sm transition-all active:scale-[0.98]"
      >
        <LogOut className="w-4 h-4 text-[#B71C1C]" />
        Sign Out of Super Admin Portal
      </button>
    </div>
  );
};
