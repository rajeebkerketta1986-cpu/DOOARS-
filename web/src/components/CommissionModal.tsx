import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Percent, X } from 'lucide-react';

export const CommissionModal: React.FC = () => {
  const { selectedPartnerForCommission, closeCommissionModal, updateCommissionRate } = useAdmin();
  const [rate, setRate] = useState(
    selectedPartnerForCommission ? selectedPartnerForCommission.commissionRate.toString() : '10'
  );

  if (!selectedPartnerForCommission) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-sm bg-white dark:bg-[#221A1A] rounded-4xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Commission Rate
              </h3>
              <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
                {selectedPartnerForCommission.name}
              </p>
            </div>
          </div>
          <button
            onClick={closeCommissionModal}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7D7575] hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
          Set the platform take rate for all completed transactions fulfilled by this partner.
        </p>

        <div>
          <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1">
            Platform Take Rate (%)
          </label>
          <input
            type="number"
            step="0.5"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-base font-bold focus:outline-none focus:border-[#B71C1C]"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={closeCommissionModal}
            className="flex-1 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] font-bold text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => updateCommissionRate(selectedPartnerForCommission.id, parseFloat(rate) || selectedPartnerForCommission.commissionRate)}
            className="flex-1 py-2.5 rounded-2xl bg-[#B71C1C] text-white font-bold text-sm shadow-md"
          >
            Save Rate
          </button>
        </div>
      </div>
    </div>
  );
};
