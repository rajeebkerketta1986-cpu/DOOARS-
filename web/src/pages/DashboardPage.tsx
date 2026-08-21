import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { MetricCard } from '../components/MetricCard';
import { StatusBadge } from '../components/StatusBadge';
import {
  Users,
  Store,
  Truck,
  TrendingUp,
  AlertTriangle,
  FileSpreadsheet,
  Megaphone,
  UserCheck,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const {
    metrics,
    orders,
    partners,
    setSelectedTab,
    openDisputeModal,
    setShowExportModal,
    setShowBroadcastModal,
    setShowAddPartnerModal
  } = useAdmin();

  const openDisputeOrders = orders.filter(o => o.disputeStatus === 'OPEN');
  const pendingPartners = partners.filter(p => p.status === 'PENDING');

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 2-Column Top KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <MetricCard
          title="Active Consumers"
          value={metrics.totalCustomers.toLocaleString('en-IN')}
          trendText="+12%"
          icon={Users}
        />
        <MetricCard
          title="Market Partners"
          value={metrics.marketPartners.toString()}
          trendText={`${metrics.pendingPartnersCount} PENDING`}
          isAlertTrend={metrics.pendingPartnersCount > 0}
          icon={Store}
          onClick={() => setSelectedTab('partners')}
        />
      </div>

      {/* Hero Gross Volume Card */}
      <div className="bg-[#B71C1C] rounded-4xl p-6 sm:p-7 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase opacity-90">
              Monthly Gross Merchant Volume (GMV)
            </span>
            <div className="w-9 h-9 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              ₹{metrics.grossVolumeRupees.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </h2>
            <p className="text-xs sm:text-sm text-red-100 mt-1 font-medium">
              Target: ₹4,75,000.00 across 5 Dooars Hubs
            </p>
          </div>

          {/* Goal Progress Bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Goal Progress</span>
              <span>72%</span>
            </div>
            <div className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full w-[72%] transition-all duration-500" />
            </div>
          </div>
        </div>

        {/* Decorative circle glow background */}
        <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      </div>

      {/* Secondary Metrics Row */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <MetricCard
          title="Today's Orders"
          value={metrics.todayOrdersCount.toString()}
          trendText="98% ON TIME"
          icon={Truck}
          onClick={() => setSelectedTab('orders')}
        />
        <MetricCard
          title="Active Disputes"
          value={metrics.activeDisputesCount.toString()}
          trendText={metrics.activeDisputesCount > 0 ? "ACTION REQ" : "CLEARED"}
          isAlertTrend={metrics.activeDisputesCount > 0}
          icon={AlertTriangle}
          onClick={() => setSelectedTab('orders')}
        />
      </div>

      {/* Priority System Flags */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
          Priority System Flags
        </h3>

        {/* Dispute Resolution Flag */}
        {openDisputeOrders.length > 0 ? (
          openDisputeOrders.map((order) => (
            <div
              key={order.id}
              onClick={() => openDisputeModal(order)}
              className="bg-white dark:bg-[#221A1A] p-4 sm:p-5 rounded-3xl border-l-4 border-l-[#B71C1C] border border-[#F4DDDB] dark:border-[#4D3F3E] flex items-center justify-between cursor-pointer hover:shadow-md transition-all group"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6] flex-shrink-0 mt-0.5">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                      Order Dispute Escalation #{order.orderNumber}
                    </p>
                    <StatusBadge statusText="OPEN DISPUTE" variant="danger" />
                  </div>
                  <p className="text-xs text-[#7D7575] dark:text-[#A09392] mt-1">
                    {order.customerName} reported: "{order.disputeReason}"
                  </p>
                  <p className="text-[11px] font-bold text-[#B71C1C] dark:text-[#FFDAD6] mt-1.5">
                    Tap to issue refund (₹{order.totalAmount}) or dismiss
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#7D7575] group-hover:translate-x-1 transition-transform" />
            </div>
          ))
        ) : (
          <div className="p-4 rounded-3xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-900 text-xs font-semibold text-green-700 dark:text-green-300">
            No active disputes. All customer deliveries reconciled smoothly!
          </div>
        )}

        {/* Pending Partner Approvals Flag */}
        {pendingPartners.length > 0 && (
          <div
            onClick={() => setSelectedTab('partners')}
            className="bg-white dark:bg-[#221A1A] p-4 sm:p-5 rounded-3xl border-l-4 border-l-amber-500 border border-[#F4DDDB] dark:border-[#4D3F3E] flex items-center justify-between cursor-pointer hover:shadow-md transition-all group"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 flex-shrink-0 mt-0.5">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                    {pendingPartners.length} Market Partner Applications Pending
                  </p>
                  <StatusBadge statusText="VERIFICATION NEEDED" variant="warning" />
                </div>
                <p className="text-xs text-[#7D7575] dark:text-[#A09392] mt-1">
                  Green Valley Mart, Dooars Fresh Tea & Kanchenjunga Organic Dairy await FSSAI license clearance.
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#7D7575] group-hover:translate-x-1 transition-transform" />
          </div>
        )}
      </div>

      {/* Quick Command Action Grid */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
          Quick Administrative Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => setShowAddPartnerModal(true)}
            className="flex items-center gap-3 p-4 rounded-3xl bg-white dark:bg-[#221A1A] border border-[#F4DDDB] dark:border-[#4D3F3E] hover:border-[#B71C1C] transition-all text-left group shadow-sm"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] group-hover:text-[#B71C1C]">
                Onboard Partner
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Enroll new Dooars store
              </p>
            </div>
          </button>

          <button
            onClick={() => setShowBroadcastModal(true)}
            className="flex items-center gap-3 p-4 rounded-3xl bg-white dark:bg-[#221A1A] border border-[#F4DDDB] dark:border-[#4D3F3E] hover:border-[#B71C1C] transition-all text-left group shadow-sm"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] group-hover:text-[#B71C1C]">
                Push Notification
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Broadcast sale / weather alert
              </p>
            </div>
          </button>

          <button
            onClick={() => setShowExportModal(true)}
            className="flex items-center gap-3 p-4 rounded-3xl bg-white dark:bg-[#221A1A] border border-[#F4DDDB] dark:border-[#4D3F3E] hover:border-[#B71C1C] transition-all text-left group shadow-sm"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] group-hover:text-[#B71C1C]">
                Export Reports
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Download GMV & GST CSV
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
