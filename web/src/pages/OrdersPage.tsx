import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { OrderStatus } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { ShoppingBag, Search, AlertTriangle, Phone, MapPin, User, CheckCircle2 } from 'lucide-react';

export const OrdersPage: React.FC = () => {
  const {
    orders,
    orderFilter,
    setOrderFilter,
    searchQuery,
    setSearchQuery,
    openDisputeModal,
    markOrderDelivered
  } = useAdmin();

  const filteredOrders = orders.filter((order) => {
    const matchesFilter = orderFilter === 'ALL' || order.orderStatus === orderFilter;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery) ||
      order.deliveryAddress.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-5 animate-fade-in pb-12">
      <div>
        <h2 className="text-xl font-bold text-[#201A1A] dark:text-[#F0E5E4]">
          Live Orders & Disputes ({orders.length})
        </h2>
        <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
          Real-Time Delivery Status, Payment Verification & Fraud Shield Escalations
        </p>
      </div>

      {/* Search & Status Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7575]" />
          <input
            type="text"
            placeholder="Search by order #DDB, customer name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#221A1A] text-xs font-semibold focus:outline-none focus:border-[#B71C1C]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {(['ALL', 'DISPUTED', 'IN_TRANSIT', 'PROCESSING', 'DELIVERED', 'REFUNDED'] as ('ALL' | OrderStatus)[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setOrderFilter(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                orderFilter === tab
                  ? 'bg-[#B71C1C] text-white shadow-sm'
                  : 'bg-white dark:bg-[#221A1A] border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] dark:text-[#A09392] hover:bg-[#FFF8F7]'
              }`}
            >
              {tab === 'ALL' ? 'All Orders' : tab === 'DISPUTED' ? '🚨 Disputed' : tab === 'IN_TRANSIT' ? '🚚 In Transit' : tab === 'PROCESSING' ? '📦 Processing' : tab === 'DELIVERED' ? '✅ Delivered' : '💳 Refunded'}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => {
            const isDisputed = order.orderStatus === 'DISPUTED' || order.disputeStatus === 'OPEN';
            return (
              <div
                key={order.id}
                className={`bg-white dark:bg-[#221A1A] rounded-3xl border p-4 sm:p-5 shadow-sm space-y-3.5 transition-all ${
                  isDisputed
                    ? 'border-l-4 border-l-[#B71C1C] border-[#F4DDDB] dark:border-[#4D3F3E]'
                    : 'border-[#F4DDDB] dark:border-[#4D3F3E]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-extrabold text-[#201A1A] dark:text-[#F0E5E4]">
                        #{order.orderNumber}
                      </span>
                      <span className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                        • {order.createdAt}
                      </span>
                    </div>
                    <p className="text-xs text-[#7D7575] dark:text-[#A09392] mt-0.5">
                      {order.paymentMode}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusBadge
                      statusText={order.orderStatus}
                      variant={
                        order.orderStatus === 'DELIVERED'
                          ? 'success'
                          : order.orderStatus === 'DISPUTED'
                          ? 'danger'
                          : order.orderStatus === 'IN_TRANSIT'
                          ? 'info'
                          : 'warning'
                      }
                    />
                  </div>
                </div>

                {/* Dispute Alert Box */}
                {isDisputed && (
                  <div className="p-3.5 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] border border-[#B71C1C]/20 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="w-5 h-5 text-[#B71C1C] dark:text-[#FFDAD6] flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-[#410002] dark:text-[#FFDAD6]">
                          Customer Dispute Claim:
                        </p>
                        <p className="text-xs text-[#410002]/90 dark:text-[#FFDAD6]/90 mt-0.5">
                          {order.disputeReason}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => openDisputeModal(order)}
                      className="px-3 py-1.5 rounded-xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-xs shadow-sm flex-shrink-0 transition-all"
                    >
                      Resolve Dispute
                    </button>
                  </div>
                )}

                {/* Items List */}
                <div className="p-3 rounded-2xl bg-[#FFF8F7] dark:bg-[#2E2424] border border-[#F4DDDB] dark:border-[#4D3F3E] space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#7D7575] dark:text-[#A09392]">
                    Cart Items ({order.items.length})
                  </p>
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs text-[#201A1A] dark:text-[#F0E5E4]">
                      <span>{item.productName} × {item.quantity}</span>
                      <span className="font-semibold">₹{item.unitPrice.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#F4DDDB] dark:border-[#4D3F3E] flex justify-between items-center text-sm font-bold text-[#B71C1C] dark:text-[#FFDAD6]">
                    <span>Total Amount</span>
                    <span>₹{order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                {/* Delivery & Fleet Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#7D7575] dark:text-[#A09392] pt-1">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#B71C1C]" />
                    <span>Customer: {order.customerName} ({order.customerPhone})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B71C1C]" />
                    <span className="truncate">{order.deliveryAddress}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-green-600" />
                    <span>Assigned Rider: {order.assignedRiderName} ({order.assignedRiderPhone})</span>
                  </div>
                </div>

                {/* Quick Delivery Reconciliation Button */}
                {order.orderStatus === 'IN_TRANSIT' && (
                  <div className="pt-2 border-t border-[#F4DDDB] dark:border-[#4D3F3E] flex justify-end">
                    <button
                      onClick={() => markOrderDelivered(order.id)}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-xs transition-all shadow-sm"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mark Delivered & Disburse Partner Share
                    </button>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E]">
            <ShoppingBag className="w-10 h-10 mx-auto text-[#7D7575] mb-2" />
            <p className="text-sm font-bold text-[#201A1A] dark:text-[#F0E5E4]">No orders match filters</p>
          </div>
        )}
      </div>
    </div>
  );
};
