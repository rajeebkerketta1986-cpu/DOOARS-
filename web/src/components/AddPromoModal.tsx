import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Tag, X } from 'lucide-react';

export const AddPromoModal: React.FC = () => {
  const { showAddPromoModal, setShowAddPromoModal, addPromoCode } = useAdmin();
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [discountPercent, setDiscountPercent] = useState('15');
  const [maxDiscount, setMaxDiscount] = useState('100');
  const [minOrder, setMinOrder] = useState('499');
  const [expiry, setExpiry] = useState('31 Sep 2026');

  if (!showAddPromoModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    addPromoCode(
      code,
      description || 'Special Discount Offer',
      parseInt(discountPercent) || 15,
      parseFloat(maxDiscount) || 100.0,
      parseFloat(minOrder) || 499.0,
      expiry || '31 Dec 2026'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-[#221A1A] rounded-4xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Create Promo Coupon
              </h3>
              <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
                Campaign & Marketing Code
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowAddPromoModal(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7D7575] hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              Coupon Code (e.g. FESTIVE25) *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. HARVEST20"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] font-mono font-bold text-sm tracking-wider uppercase focus:outline-none focus:border-[#B71C1C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              Offer Description *
            </label>
            <input
              type="text"
              required
              placeholder="Flat 15% off on fresh produce"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
                Discount %
              </label>
              <input
                type="number"
                value={discountPercent}
                onChange={(e) => setDiscountPercent(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
                Max Cap (₹)
              </label>
              <input
                type="number"
                value={maxDiscount}
                onChange={(e) => setMaxDiscount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
                Min Cart (₹)
              </label>
              <input
                type="number"
                value={minOrder}
                onChange={(e) => setMinOrder(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
                Expiry Date
              </label>
              <input
                type="text"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddPromoModal(false)}
              className="flex-1 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] font-bold text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-2xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-sm shadow-md"
            >
              Publish Coupon
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
