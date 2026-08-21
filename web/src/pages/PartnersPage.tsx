import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { PartnerStatus } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { Store, Plus, Search, CheckCircle, XCircle, Percent, PauseCircle, PlayCircle, MapPin, Phone, Award } from 'lucide-react';

export const PartnersPage: React.FC = () => {
  const {
    partners,
    partnerFilter,
    setPartnerFilter,
    searchQuery,
    setSearchQuery,
    approvePartner,
    rejectPartner,
    togglePartnerSuspend,
    openCommissionModal,
    setShowAddPartnerModal
  } = useAdmin();

  const filteredPartners = partners.filter((partner) => {
    const matchesFilter = partnerFilter === 'ALL' || partner.status === partnerFilter;
    const matchesSearch =
      partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      partner.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      partner.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      partner.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-5 animate-fade-in pb-12">
      {/* Header with Title and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#201A1A] dark:text-[#F0E5E4]">
            Market Partners ({partners.length})
          </h2>
          <p className="text-xs text-[#7D7575] dark:text-[#A09392]">
            Store Approvals, FSSAI Verification & Commission Rates
          </p>
        </div>
        <button
          onClick={() => setShowAddPartnerModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-xs shadow-md transition-all active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          Onboard Partner
        </button>
      </div>

      {/* Search and Category Filter Chips */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7575]" />
          <input
            type="text"
            placeholder="Search stores by name, category, or Dooars cluster..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#221A1A] text-xs font-semibold focus:outline-none focus:border-[#B71C1C]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {(['ALL', 'PENDING', 'ACTIVE', 'SUSPENDED'] as ('ALL' | PartnerStatus)[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setPartnerFilter(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                partnerFilter === tab
                  ? 'bg-[#B71C1C] text-white shadow-sm'
                  : 'bg-white dark:bg-[#221A1A] border border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] dark:text-[#A09392] hover:bg-[#FFF8F7]'
              }`}
            >
              {tab === 'ALL' ? 'All Partners' : tab === 'PENDING' ? '⏳ Pending Approvals' : tab === 'ACTIVE' ? '✅ Active Stores' : '⛔ Suspended'}
            </button>
          ))}
        </div>
      </div>

      {/* Partners List */}
      <div className="space-y-3.5">
        {filteredPartners.length > 0 ? (
          filteredPartners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-4 sm:p-5 shadow-sm space-y-3.5 transition-all hover:border-[#B71C1C]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFF8F7] dark:bg-[#2E2424] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6] flex-shrink-0">
                    <Store className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#201A1A] dark:text-[#F0E5E4] leading-snug">
                      {partner.name}
                    </h3>
                    <p className="text-xs font-medium text-[#7D7575] dark:text-[#A09392]">
                      {partner.category} • Owner: {partner.ownerName}
                    </p>
                  </div>
                </div>

                <StatusBadge
                  statusText={partner.status}
                  variant={
                    partner.status === 'ACTIVE'
                      ? 'success'
                      : partner.status === 'PENDING'
                      ? 'warning'
                      : 'danger'
                  }
                />
              </div>

              {/* Meta information: location, phone, fssai, commission */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#F4DDDB] dark:border-[#4D3F3E] text-xs">
                <div className="flex items-center gap-1.5 text-[#7D7575] dark:text-[#A09392]">
                  <MapPin className="w-3.5 h-3.5 text-[#B71C1C]" />
                  <span className="truncate">{partner.location}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#7D7575] dark:text-[#A09392]">
                  <Phone className="w-3.5 h-3.5 text-[#B71C1C]" />
                  <span>{partner.phone}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#7D7575] dark:text-[#A09392]">
                  <Award className="w-3.5 h-3.5 text-[#B71C1C]" />
                  <span className="truncate">{partner.fssaiNumber}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#201A1A] dark:text-[#F0E5E4] font-bold">
                  <Percent className="w-3.5 h-3.5 text-[#B71C1C]" />
                  <span>{partner.commissionRate}% Commission</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {partner.status === 'PENDING' && (
                  <>
                    <button
                      onClick={() => approvePartner(partner.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-xs shadow-sm transition-all"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Approve & Verify FSSAI
                    </button>
                    <button
                      onClick={() => rejectPartner(partner.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-bold text-xs transition-all"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>
                  </>
                )}

                {partner.status !== 'PENDING' && (
                  <button
                    onClick={() => togglePartnerSuspend(partner.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                      partner.status === 'SUSPENDED'
                        ? 'border-green-300 text-green-700 bg-green-50'
                        : 'border-[#F4DDDB] dark:border-[#4D3F3E] text-[#7D7575] hover:text-[#B71C1C]'
                    }`}
                  >
                    {partner.status === 'SUSPENDED' ? (
                      <>
                        <PlayCircle className="w-3.5 h-3.5" />
                        Reactivate Store
                      </>
                    ) : (
                      <>
                        <PauseCircle className="w-3.5 h-3.5" />
                        Suspend Store
                      </>
                    )}
                  </button>
                )}

                <button
                  onClick={() => openCommissionModal(partner)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#F4DDDB] dark:border-[#4D3F3E] text-xs font-bold text-[#201A1A] dark:text-[#F0E5E4] hover:border-[#B71C1C] transition-all ml-auto"
                >
                  <Percent className="w-3.5 h-3.5 text-[#B71C1C]" />
                  Adjust Commission
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center bg-white dark:bg-[#221A1A] rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E]">
            <Store className="w-10 h-10 mx-auto text-[#7D7575] mb-2" />
            <p className="text-sm font-bold text-[#201A1A] dark:text-[#F0E5E4]">No partners found</p>
            <p className="text-xs text-[#7D7575] dark:text-[#A09392] mt-1">Try changing search keyword or filter</p>
          </div>
        )}
      </div>
    </div>
  );
};
