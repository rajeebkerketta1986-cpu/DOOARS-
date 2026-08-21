import React from 'react';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { Header } from './components/Header';
import { Navbar } from './components/Navbar';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { PartnersPage } from './pages/PartnersPage';
import { OrdersPage } from './pages/OrdersPage';
import { MarketingPage } from './pages/MarketingPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { DisputeModal } from './components/DisputeModal';
import { AddPartnerModal } from './components/AddPartnerModal';
import { AddPromoModal } from './components/AddPromoModal';
import { BroadcastModal } from './components/BroadcastModal';
import { ExportModal } from './components/ExportModal';
import { CommissionModal } from './components/CommissionModal';
import { CheckCircle2, X } from 'lucide-react';

const AdminContent: React.FC = () => {
  const { isAuthenticated, selectedTab, userMessage, clearUserMessage } = useAdmin();

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  const renderActiveTab = () => {
    switch (selectedTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'partners':
        return <PartnersPage />;
      case 'orders':
        return <OrdersPage />;
      case 'marketing':
        return <MarketingPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FEF7F6] dark:bg-[#181212] text-[#1D1B1B] dark:text-[#F0E5E4] font-sans antialiased transition-colors flex flex-col selection:bg-[#FFDAD6] selection:text-[#410002]">
      {/* Top Header */}
      <Header />

      {/* Main Layout Area */}
      <div className="flex-1 flex w-full max-w-7xl mx-auto">
        {/* Desktop Sidebar & Mobile Bottom Navigation */}
        <Navbar />

        {/* Dynamic Page Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 pb-24 md:pb-10 max-w-4xl overflow-y-auto">
          {renderActiveTab()}
        </main>
      </div>

      {/* Floating Notification Toast */}
      {userMessage && (
        <div className="fixed bottom-24 md:bottom-6 right-4 sm:right-6 z-50 max-w-md bg-[#201A1A] text-white px-4 py-3 rounded-2xl shadow-xl border border-white/10 flex items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FFDAD6] flex-shrink-0" />
            <p className="text-xs font-semibold">{userMessage}</p>
          </div>
          <button
            onClick={clearUserMessage}
            className="text-white/60 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Modals & Dialog Overlays */}
      <DisputeModal />
      <AddPartnerModal />
      <AddPromoModal />
      <BroadcastModal />
      <ExportModal />
      <CommissionModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AdminProvider>
      <AdminContent />
    </AdminProvider>
  );
};

export default App;
