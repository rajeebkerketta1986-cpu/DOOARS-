import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { TargetAudience } from '../types';
import { Megaphone, X, Send } from 'lucide-react';

export const BroadcastModal: React.FC = () => {
  const { showBroadcastModal, setShowBroadcastModal, sendBroadcast } = useAdmin();
  const [title, setTitle] = useState('🎉 Weekend Fresh Harvest Flash Sale!');
  const [body, setBody] = useState('Flat ₹100 Off on fresh vegetables & pure hill tea orders today. Use code DOOARS100.');
  const [audience, setAudience] = useState<TargetAudience>('ALL_USERS');
  const [isHighPriority, setIsHighPriority] = useState(true);

  if (!showBroadcastModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    sendBroadcast(title, body, audience, isHighPriority);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-[#221A1A] rounded-4xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Create Push Broadcast
              </h3>
              <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
                Targeted Mass Notification
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowBroadcastModal(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7D7575] hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              Broadcast Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
              Notification Message Body *
            </label>
            <textarea
              required
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm focus:outline-none focus:border-[#B71C1C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1.5">
              Target Audience
            </label>
            <div className="space-y-1.5">
              {[
                { key: 'ALL_USERS', label: 'All Customers (1,420 users)' },
                { key: 'PARTNERS_ONLY', label: 'Market Partners (48 stores)' },
                { key: 'FLEET_ONLY', label: 'Delivery Fleet (32 riders)' }
              ].map((item) => (
                <label
                  key={item.key}
                  className={`flex items-center gap-2.5 p-2.5 rounded-2xl border cursor-pointer text-xs font-semibold ${
                    audience === item.key
                      ? 'border-[#B71C1C] bg-[#FFF8F7] dark:bg-[#2E2424] text-[#B71C1C] dark:text-[#FFDAD6]'
                      : 'border-[#F4DDDB] dark:border-[#4D3F3E] text-[#201A1A] dark:text-[#F0E5E4]'
                  }`}
                >
                  <input
                    type="radio"
                    name="targetAudience"
                    checked={audience === item.key}
                    onChange={() => setAudience(item.key as TargetAudience)}
                    className="accent-[#B71C1C]"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FFF8F7] dark:bg-[#2E2424] border border-[#F4DDDB] dark:border-[#4D3F3E]">
            <div>
              <span className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] block">High Priority Push</span>
              <span className="text-[11px] text-[#7D7575] dark:text-[#A09392]">Bypass do-not-disturb on critical logistics</span>
            </div>
            <input
              type="checkbox"
              checked={isHighPriority}
              onChange={(e) => setIsHighPriority(e.target.checked)}
              className="w-4 h-4 accent-[#B71C1C] cursor-pointer"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowBroadcastModal(false)}
              className="flex-1 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] font-bold text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-sm shadow-md"
            >
              <Send className="w-4 h-4" />
              Dispatch Push
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
