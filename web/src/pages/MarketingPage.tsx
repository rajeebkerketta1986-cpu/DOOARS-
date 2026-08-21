import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { StatusBadge } from '../components/StatusBadge';
import { Megaphone, Tag, Plus, Send, Radio, Percent, Calendar } from 'lucide-react';

export const MarketingPage: React.FC = () => {
  const {
    broadcasts,
    promoCodes,
    setShowBroadcastModal,
    setShowAddPromoModal,
    togglePromoStatus
  } = useAdmin();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#201A1A] dark:text-[#F0E5E4]">
            Marketing & Broadcast Hub
          </h2>
          <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
            Push Notification Alerts, Discount Vouchers & Engagement Campaigns
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowBroadcastModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-xs shadow-md transition-all active:scale-[0.98]"
          >
            <Send className="w-4 h-4" />
            New Broadcast
          </button>
          <button
            onClick={() => setShowAddPromoModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#221A1A] hover:border-[#B71C1C] font-bold text-xs text-[#201A1A] dark:text-[#F0E5E4] transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4 text-[#B71C1C]" />
            New Coupon
          </button>
        </div>
      </div>

      {/* Active Discount Coupons Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#B71C1C]" />
            <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
              Active Promo Coupons ({promoCodes.length})
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {promoCodes.map((promo) => (
            <div
              key={promo.id}
              className="bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-4 sm:p-5 shadow-sm space-y-3 transition-all hover:border-[#B71C1C]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-base tracking-wider text-[#B71C1C] dark:text-[#FFDAD6] bg-[#FFF8F7] dark:bg-[#2E2424] px-2.5 py-1 rounded-xl border border-[#F4DDDB] dark:border-[#4D3F3E]">
                      {promo.code}
                    </span>
                    <StatusBadge
                      statusText={promo.isActive ? 'ACTIVE' : 'DISABLED'}
                      variant={promo.isActive ? 'success' : 'danger'}
                    />
                  </div>
                  <p className="text-xs text-[#7D7575] dark:text-[#A09392] mt-2 font-medium">
                    {promo.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F4DDDB] dark:border-[#4D3F3E] text-xs">
                <div className="flex items-center gap-1.5 text-[#7D7575] dark:text-[#A09392]">
                  <Percent className="w-3.5 h-3.5 text-[#B71C1C]" />
                  <span>{promo.discountPercent}% Off (Up to ₹{promo.maxDiscountRupees})</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#7D7575] dark:text-[#A09392]">
                  <Calendar className="w-3.5 h-3.5 text-[#B71C1C]" />
                  <span>Exp: {promo.expiryDate}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-bold text-[#7D7575] dark:text-[#A09392]">
                  {promo.usageCount} Redemptions
                </span>
                <button
                  onClick={() => togglePromoStatus(promo.id)}
                  className={`text-xs font-bold px-3 py-1 rounded-xl transition-all ${
                    promo.isActive
                      ? 'border border-red-200 text-red-600 hover:bg-red-50'
                      : 'border border-green-200 text-green-700 hover:bg-green-50'
                  }`}
                >
                  {promo.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Broadcast History Section */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-[#B71C1C]" />
          <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
            Recent Push Broadcast History
          </h3>
        </div>

        <div className="space-y-3">
          {broadcasts.map((b) => (
            <div
              key={b.id}
              className="bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-4 sm:p-5 shadow-sm space-y-2"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                    {b.title}
                  </h4>
                  <p className="text-xs text-[#7D7575] dark:text-[#A09392] mt-1">
                    {b.body}
                  </p>
                </div>
                <StatusBadge
                  statusText={b.targetAudience.replace('_', ' ')}
                  variant={b.isHighPriority ? 'danger' : 'info'}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] font-semibold text-[#7D7575] dark:text-[#A09392] pt-2 border-t border-[#F4DDDB] dark:border-[#4D3F3E]">
                <span className="flex items-center gap-1">
                  <Radio className="w-3.5 h-3.5 text-[#B71C1C]" />
                  Delivered to {b.recipientCount} targets
                </span>
                <span>{b.sentAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
