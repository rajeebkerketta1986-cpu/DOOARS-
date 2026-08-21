import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { Download, FileSpreadsheet, FileText, ShieldAlert, X } from 'lucide-react';

export const ExportModal: React.FC = () => {
  const { showExportModal, setShowExportModal, showMessage } = useAdmin();

  if (!showExportModal) return null;

  const handleExport = (reportType: string) => {
    setShowExportModal(false);
    showMessage(`Generated & Downloaded: ${reportType} (Secure CSV)`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-[#221A1A] rounded-4xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#201A1A] dark:text-[#F0E5E4]">
                Export Audit Ledger
              </h3>
              <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
                Compliant Enterprise Reports
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowExportModal(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7D7575] hover:bg-[#FFF8F7] dark:hover:bg-[#2E2424]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
          Select format to generate encrypted audit ledger for Dooars Daily Basket operations:
        </p>

        <div className="space-y-2.5">
          <button
            onClick={() => handleExport('Monthly Revenue & Gross Volume CSV')}
            className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-[#FFF8F7] dark:bg-[#2E2424] hover:border-[#B71C1C] transition-all text-left group"
          >
            <FileSpreadsheet className="w-5 h-5 text-[#B71C1C]" />
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] group-hover:text-[#B71C1C]">
                Monthly Revenue & GMV Ledger (.CSV)
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Detailed breakdown per market partner & order
              </p>
            </div>
          </button>

          <button
            onClick={() => handleExport('Partner Settlements & GST Tax PDF')}
            className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-[#FFF8F7] dark:bg-[#2E2424] hover:border-[#B71C1C] transition-all text-left group"
          >
            <FileText className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] group-hover:text-green-600">
                Partner Settlement Disbursements (.PDF)
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Bank payout batches, commissions & GST credits
              </p>
            </div>
          </button>

          <button
            onClick={() => handleExport('Dispute & Customer Wallet Logs')}
            className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-[#FFF8F7] dark:bg-[#2E2424] hover:border-[#B71C1C] transition-all text-left group"
          >
            <ShieldAlert className="w-5 h-5 text-sky-600" />
            <div>
              <p className="text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] group-hover:text-sky-600">
                Dispute & Customer Refund Logs (.CSV)
              </p>
              <p className="text-[11px] text-[#7D7575] dark:text-[#A09392]">
                Escalation trail, resolution times & notes
              </p>
            </div>
          </button>
        </div>

        <button
          onClick={() => setShowExportModal(false)}
          className="w-full py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] font-bold text-sm"
        >
          Close
        </button>
      </div>
    </div>
  );
};
