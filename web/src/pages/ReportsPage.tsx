import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { BarChart3, Download, FileSpreadsheet, AlertCircle, ShieldCheck } from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { auditLogs, setShowExportModal, showMessage } = useAdmin();

  const handleQuickDownload = () => {
    showMessage('Exporting Monthly Revenue CSV...');
    setTimeout(() => {
      showMessage('Monthly Revenue CSV downloaded successfully!');
    }, 800);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div>
        <h2 className="text-xl font-bold text-[#201A1A] dark:text-[#F0E5E4]">
          Enterprise Audit Reports
        </h2>
        <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
          Financial Settlements, Tax Ledger & Administrative Action Audit Trail
        </p>
      </div>

      {/* Download Action Card */}
      <div className="bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
              Comprehensive Financial Reports
            </h3>
            <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
              Generate CSV/PDF ledgers across Madarihat, Birpara, Alipurduar, Hasimara & Siliguri.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleQuickDownload}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-xs shadow-md transition-all active:scale-[0.98]"
          >
            <Download className="w-4 h-4" />
            Export Monthly Revenue CSV
          </button>
          <button
            onClick={() => setShowExportModal(true)}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#221A1A] hover:border-[#B71C1C] text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] transition-all"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#B71C1C]" />
            Custom Report Generator
          </button>
        </div>
      </div>

      {/* Financial Ledger Breakdown */}
      <div className="bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-5 sm:p-6 shadow-sm space-y-3.5">
        <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
          Financial Ledger Summary (August 2026)
        </h3>

        <div className="space-y-2.5 text-xs">
          <div className="flex justify-between items-center py-1">
            <span className="text-[#7D7575] dark:text-[#A09392]">Total Gross Merchant Volume (GMV):</span>
            <span className="font-bold text-[#201A1A] dark:text-[#F0E5E4]">₹3,42,500.00</span>
          </div>

          <div className="flex justify-between items-center py-1">
            <span className="text-[#7D7575] dark:text-[#A09392]">Platform Commission (Avg 12%):</span>
            <span className="font-bold text-green-600 dark:text-green-400">₹41,100.00</span>
          </div>

          <div className="flex justify-between items-center py-1">
            <span className="text-[#7D7575] dark:text-[#A09392]">Partner Settlements Disbursed:</span>
            <span className="font-bold text-[#201A1A] dark:text-[#F0E5E4]">₹2,87,700.00</span>
          </div>

          <div className="flex justify-between items-center py-1">
            <span className="text-[#7D7575] dark:text-[#A09392]">Dispute Wallet Refunds:</span>
            <span className="font-bold text-[#B71C1C] dark:text-[#FFDAD6]">₹1,450.00</span>
          </div>

          <div className="pt-2 border-t border-[#F4DDDB] dark:border-[#4D3F3E] flex justify-between items-center text-[#7D7575] dark:text-[#A09392]">
            <span>Tax & GST Compliance (18% on Commission):</span>
            <span className="font-semibold">₹7,398.00</span>
          </div>
        </div>
      </div>

      {/* Administrative Audit Trail */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4]">
          System Action Audit Trail
        </h3>

        <div className="space-y-2.5">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="bg-white dark:bg-[#221A1A] rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-3.5 shadow-sm flex items-start gap-3"
            >
              <div className="mt-0.5 flex-shrink-0">
                {log.isAlert ? (
                  <AlertCircle className="w-4 h-4 text-[#B71C1C]" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-green-600" />
                )}
              </div>
              <div className="space-y-0.5 flex-1">
                <div className="flex items-center justify-between">
                  <p className={`text-xs font-bold ${log.isAlert ? 'text-[#B71C1C]' : 'text-[#201A1A] dark:text-[#F0E5E4]'}`}>
                    {log.action}
                  </p>
                  <span className="text-[10px] text-[#7D7575] dark:text-[#A09392]">
                    {log.timestamp}
                  </span>
                </div>
                <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
                  {log.details}
                </p>
                <p className="text-[10px] font-medium text-[#7D7575] dark:text-[#A09392]">
                  By: {log.adminName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
