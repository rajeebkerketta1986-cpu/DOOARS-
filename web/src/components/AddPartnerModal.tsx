import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Store, X } from 'lucide-react';

export const AddPartnerModal: React.FC = () => {
  const { showAddPartnerModal, setShowAddPartnerModal, addNewPartner } = useAdmin();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Daily Groceries & Essentials');
  const [owner, setOwner] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Madarihat, Dooars');
  const [fssai, setFssai] = useState('');
  const [commission, setCommission] = useState('10.0');

  const categories = [
    'Daily Groceries & Essentials',
    'Organic Tea & Hill Spices',
    'Pure Milk, Paneer & Ghee',
    'Supermarket & FMCG',
    'Fresh Farm Vegetables',
    'Bakery & Sweets'
  ];

  if (!showAddPartnerModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !owner.trim()) return;
    addNewPartner(
      name,
      category,
      owner,
      phone || '+91 98320 00000',
      location,
      fssai || 'FSSAI-12822013009999',
      parseFloat(commission) || 10.0
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-[#221A1A] rounded-4xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Onboard Market Partner
              </h3>
              <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
                Dooars Merchant Enrollment
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowAddPartnerModal(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7D7575] hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              Store / Business Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Dooars Spice Hub"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              Owner Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ramesh Roy"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91 98320 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
                Commission (%)
              </label>
              <input
                type="number"
                step="0.5"
                value={commission}
                onChange={(e) => setCommission(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              Hub Location (Market / Town)
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              FSSAI License / Registration No.
            </label>
            <input
              type="text"
              placeholder="FSSAI-1282..."
              value={fssai}
              onChange={(e) => setFssai(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddPartnerModal(false)}
              className="flex-1 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] font-bold text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-2xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-sm shadow-md"
            >
              Activate Partner
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
