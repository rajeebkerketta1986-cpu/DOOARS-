import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { AdminTab } from '../types';
import { LayoutDashboard, Store, ShoppingBag, Megaphone, BarChart3, Settings } from 'lucide-react';

interface NavItem {
  tab: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  { tab: 'dashboard', label: 'Admin', icon: LayoutDashboard },
  { tab: 'partners', label: 'Partner', icon: Store },
  { tab: 'orders', label: 'Orders', icon: ShoppingBag },
  { tab: 'marketing', label: 'Promo', icon: Megaphone },
  { tab: 'reports', label: 'Audit', icon: BarChart3 },
];

export const Navbar: React.FC = () => {
  const { selectedTab, setSelectedTab } = useAdmin();

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-20 bg-[#F7F2F2]/95 dark:bg-[#1F1717]/95 backdrop-blur-md border-t border-[#F4DDDB] dark:border-[#4D3F3E] flex items-center justify-around px-2 pb-2 transition-colors">
        {navItems.map((item) => {
          const isSelected = selectedTab === item.tab;
          const Icon = item.icon;
          return (
            <button
              key={item.tab}
              onClick={() => setSelectedTab(item.tab)}
              className={`flex flex-col items-center justify-center gap-1 w-16 transition-all active:scale-95 ${
                isSelected ? 'text-[#B71C1C] dark:text-[#FFDAD6]' : 'text-[#7D7575] dark:text-[#A09392]'
              }`}
            >
              <div
                className={`w-12 h-8 flex items-center justify-center rounded-full transition-colors ${
                  isSelected ? 'bg-[#FFDAD6] dark:bg-[#93000A]' : 'bg-transparent'
                }`}
              >
                <Icon className={`w-5 h-5 ${isSelected ? 'stroke-[2.5]' : 'stroke-2'}`} />
              </div>
              <span className={`text-[10px] uppercase tracking-tighter ${isSelected ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Desktop Side Navigation Bar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-[#F4DDDB] dark:border-[#4D3F3E] bg-[#F7F2F2] dark:bg-[#1F1717] p-4 justify-between h-[calc(100vh-61px)] sticky top-[61px]">
        <div className="space-y-1.5">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#7D7575] dark:text-[#A09392] mb-3">
            Management Hub
          </p>
          {navItems.map((item) => {
            const isSelected = selectedTab === item.tab;
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                onClick={() => setSelectedTab(item.tab)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all text-left ${
                  isSelected
                    ? 'bg-[#FFDAD6] dark:bg-[#93000A] text-[#B71C1C] dark:text-[#FFDAD6] shadow-sm'
                    : 'text-[#7D7575] dark:text-[#A09392] hover:bg-white/60 dark:hover:bg-white/5 hover:text-[#201A1A] dark:hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${isSelected ? 'stroke-[2.5]' : 'stroke-2'}`} />
                <span>{item.label === 'Admin' ? 'Command Center' : item.label === 'Partner' ? 'Partner Approvals' : item.label === 'Promo' ? 'Broadcast & Coupons' : item.label === 'Audit' ? 'Audit & Reports' : 'Order Manager'}</span>
              </button>
            );
          })}
        </div>

        {/* Profile Settings shortcut at bottom of desktop sidebar */}
        <button
          onClick={() => setSelectedTab('settings')}
          className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all text-left ${
            selectedTab === 'settings'
              ? 'bg-[#FFDAD6] dark:bg-[#93000A] text-[#B71C1C] dark:text-[#FFDAD6]'
              : 'text-[#7D7575] dark:text-[#A09392] hover:bg-white/60 dark:hover:bg-white/5'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span>Super Admin Profile</span>
        </button>
      </aside>
    </>
  );
};
