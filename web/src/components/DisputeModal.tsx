import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { AlertTriangle, X, Wallet, ShieldAlert } from 'lucide-react';

export const DisputeModal: React.FC = () => {
  const { selectedOrderForDispute, closeDisputeModal, issueRefund, dismissDispute } = useAdmin();
  const [isPartialMode, setIsPartialMode] = useState(false);
  const [customAmount, setCustomAmount] = useState(
    selectedOrderForDispute ? selectedOrderForDispute.totalAmount.toString() : '0'
  );

  if (!selectedOrderForDispute) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-[#221A1A] rounded-4xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Dispute: {selectedOrderForDispute.orderNumber}
              </h3>
              <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
                Priority Escalation Resolution
              </p>
            </div>
          </div>
          <button
            onClick={closeDisputeModal}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7D7575] hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Details Preview */}
        <div className="p-4 rounded-2xl bg-[#FFF8F7] dark:bg-[#2E2424] border border-[#F4DDDB] dark:border-[#4D3F3E] space-y-2">
          <div className="flex justify-between text-xs font-semibold text-[#201A1A] dark:text-[#F0E5E4]">
            <span>Customer:</span>
            <span>{selectedOrderForDispute.customerName} ({selectedOrderForDispute.customerPhone})</span>
          </div>
          <div className="text-xs">
            <span className="font-bold text-[#B71C1C] dark:text-[#FFDAD6]">Dispute Reason: </span>
            <span className="text-[#7D7575] dark:text-[#A09392]">{selectedOrderForDispute.disputeReason}</span>
          </div>
          <div className="pt-2 border-t border-[#F4DDDB] dark:border-[#4D3F3E] flex justify-between items-center">
            <span className="text-xs font-semibold text-[#7D7575] dark:text-[#A09392]">Order Value</span>
            <span className="text-sm font-bold text-[#B71C1C] dark:text-[#FFDAD6]">
              ₹{selectedOrderForDispute.totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        {!isPartialMode ? (
          <div className="space-y-3">
            <button
              onClick={() => issueRefund(selectedOrderForDispute.id, selectedOrderForDispute.totalAmount)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-sm shadow-md transition-all active:scale-[0.98]"
            >
              <Wallet className="w-4 h-4" />
              Issue Full Refund (₹{selectedOrderForDispute.totalAmount.toFixed(2)})
            </button>

            <button
              onClick={() => setIsPartialMode(true)}
              className="w-full py-3 px-4 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#221A1A] text-[#201A1A] dark:text-[#F0E5E4] font-bold text-sm hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424] transition-all"
            >
              Custom / Partial Refund Amount
            </button>

            <button
              onClick={() => dismissDispute(selectedOrderForDispute.id, "Verified by Admin")}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] dark:text-[#A09392] font-semibold text-sm hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424] transition-all"
            >
              <ShieldAlert className="w-4 h-4" />
              Dismiss Dispute & Mark Resolved
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
                Refund Amount (₹)
              </label>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-[#201A1A] dark:text-[#F0E5E4] font-bold text-base focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsPartialMode(false)}
                className="flex-1 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] font-bold text-sm"
              >
                Back
              </button>
              <button
                onClick={() => issueRefund(selectedOrderForDispute.id, parseFloat(customAmount) || selectedOrderForDispute.totalAmount)}
                className="flex-1 py-2.5 rounded-2xl bg-[#B71C1C] text-white font-bold text-sm shadow-md"
              >
                Confirm Refund
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
