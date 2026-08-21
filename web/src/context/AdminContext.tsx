import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AdminTab,
  AdminUser,
  Partner,
  Order,
  BroadcastMessage,
  PromoCode,
  AuditLog,
  DashboardMetrics,
  TargetAudience,
  PartnerStatus,
  OrderStatus
} from '../types';
import {
  initialMetrics,
  initialPartners,
  initialOrders,
  initialBroadcasts,
  initialPromoCodes,
  initialAuditLogs
} from '../data/mockData';

interface AdminContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  selectedTab: AdminTab;
  isDarkMode: boolean;
  metrics: DashboardMetrics;
  partners: Partner[];
  orders: Order[];
  broadcasts: BroadcastMessage[];
  promoCodes: PromoCode[];
  auditLogs: AuditLog[];
  searchQuery: string;
  partnerFilter: 'ALL' | PartnerStatus;
  orderFilter: 'ALL' | OrderStatus;
  userMessage: string | null;
  
  // Modals state
  selectedOrderForDispute: Order | null;
  selectedPartnerForCommission: Partner | null;
  showAddPartnerModal: boolean;
  showAddPromoModal: boolean;
  showBroadcastModal: boolean;
  showExportModal: boolean;

  // Actions
  login: (email: string, role: string) => void;
  logout: () => void;
  setSelectedTab: (tab: AdminTab) => void;
  toggleDarkMode: () => void;
  setSearchQuery: (query: string) => void;
  setPartnerFilter: (filter: 'ALL' | PartnerStatus) => void;
  setOrderFilter: (filter: 'ALL' | OrderStatus) => void;
  clearUserMessage: () => void;
  showMessage: (msg: string) => void;

  // Modal controls
  openDisputeModal: (order: Order) => void;
  closeDisputeModal: () => void;
  openCommissionModal: (partner: Partner) => void;
  closeCommissionModal: () => void;
  setShowAddPartnerModal: (show: boolean) => void;
  setShowAddPromoModal: (show: boolean) => void;
  setShowBroadcastModal: (show: boolean) => void;
  setShowExportModal: (show: boolean) => void;

  // Business Actions
  approvePartner: (partnerId: string) => void;
  rejectPartner: (partnerId: string) => void;
  togglePartnerSuspend: (partnerId: string) => void;
  updateCommissionRate: (partnerId: string, newRate: number) => void;
  addNewPartner: (name: string, category: string, owner: string, phone: string, location: string, fssai: string, commission: number) => void;
  
  issueRefund: (orderId: string, amount?: number) => void;
  dismissDispute: (orderId: string, note?: string) => void;
  markOrderDelivered: (orderId: string) => void;

  sendBroadcast: (title: string, body: string, audience: TargetAudience, isHighPriority: boolean) => void;
  addPromoCode: (code: string, description: string, discountPercent: number, maxDiscount: number, minOrder: number, expiry: string) => void;
  togglePromoStatus: (promoId: string) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('ddb_admin_user');
    return saved ? JSON.parse(saved) : {
      id: 'admin_1',
      name: 'Rajeeb Kerketta',
      email: 'admin@dooarsbasket.com',
      role: 'super_admin',
      hubLocation: 'Madarihat Central Cluster, Dooars'
    };
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('ddb_auth') === 'true';
  });

  const [selectedTab, setSelectedTab] = useState<AdminTab>('dashboard');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('ddb_dark_mode') === 'true';
  });

  const [metrics, setMetrics] = useState<DashboardMetrics>(() => {
    const saved = localStorage.getItem('ddb_metrics');
    return saved ? JSON.parse(saved) : initialMetrics;
  });

  const [partners, setPartners] = useState<Partner[]>(() => {
    const saved = localStorage.getItem('ddb_partners');
    return saved ? JSON.parse(saved) : initialPartners;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('ddb_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [broadcasts, setBroadcasts] = useState<BroadcastMessage[]>(() => {
    const saved = localStorage.getItem('ddb_broadcasts');
    return saved ? JSON.parse(saved) : initialBroadcasts;
  });

  const [promoCodes, setPromoCodes] = useState<PromoCode[]>(() => {
    const saved = localStorage.getItem('ddb_promos');
    return saved ? JSON.parse(saved) : initialPromoCodes;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('ddb_audit_logs');
    return saved ? JSON.parse(saved) : initialAuditLogs;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [partnerFilter, setPartnerFilter] = useState<'ALL' | PartnerStatus>('ALL');
  const [orderFilter, setOrderFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [userMessage, setUserMessage] = useState<string | null>(null);

  // Modals
  const [selectedOrderForDispute, setSelectedOrderForDispute] = useState<Order | null>(null);
  const [selectedPartnerForCommission, setSelectedPartnerForCommission] = useState<Partner | null>(null);
  const [showAddPartnerModal, setShowAddPartnerModal] = useState(false);
  const [showAddPromoModal, setShowAddPromoModal] = useState(false);
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('ddb_auth', isAuthenticated ? 'true' : 'false');
    if (user) localStorage.setItem('ddb_admin_user', JSON.stringify(user));
  }, [isAuthenticated, user]);

  useEffect(() => {
    localStorage.setItem('ddb_partners', JSON.stringify(partners));
  }, [partners]);

  useEffect(() => {
    localStorage.setItem('ddb_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('ddb_broadcasts', JSON.stringify(broadcasts));
  }, [broadcasts]);

  useEffect(() => {
    localStorage.setItem('ddb_promos', JSON.stringify(promoCodes));
  }, [promoCodes]);

  useEffect(() => {
    localStorage.setItem('ddb_metrics', JSON.stringify(metrics));
  }, [metrics]);

  useEffect(() => {
    localStorage.setItem('ddb_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('ddb_dark_mode', isDarkMode ? 'true' : 'false');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const showMessage = (msg: string) => {
    setUserMessage(msg);
  };

  const clearUserMessage = () => {
    setUserMessage(null);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const login = (email: string, role: string) => {
    const adminUser: AdminUser = {
      id: 'admin_1',
      name: email.includes('admin') ? 'Rajeeb Kerketta' : 'Admin User',
      email,
      role,
      hubLocation: 'Madarihat Central Cluster, Dooars'
    };
    setUser(adminUser);
    setIsAuthenticated(true);
    showMessage(`Authenticated as Super Admin: ${email}`);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('ddb_auth');
    showMessage('Logged out successfully');
  };

  const openDisputeModal = (order: Order) => setSelectedOrderForDispute(order);
  const closeDisputeModal = () => setSelectedOrderForDispute(null);

  const openCommissionModal = (partner: Partner) => setSelectedPartnerForCommission(partner);
  const closeCommissionModal = () => setSelectedPartnerForCommission(null);

  // Business logic
  const approvePartner = (partnerId: string) => {
    setPartners(prev => prev.map(p => p.id === partnerId ? { ...p, status: 'ACTIVE' } : p));
    setMetrics(prev => ({
      ...prev,
      pendingPartnersCount: Math.max(0, prev.pendingPartnersCount - 1),
      marketPartners: prev.marketPartners + 1
    }));
    const target = partners.find(p => p.id === partnerId);
    const newLog: AuditLog = {
      id: `l_${Date.now()}`,
      action: 'Partner Approved',
      adminName: user?.name || 'Super Admin',
      timestamp: 'Just now',
      details: `Approved application for ${target?.name || partnerId}. Active on Dooars platform.`,
      isAlert: false
    };
    setAuditLogs(prev => [newLog, ...prev]);
    showMessage(`Partner ${target?.name} is now approved & active!`);
  };

  const rejectPartner = (partnerId: string) => {
    const target = partners.find(p => p.id === partnerId);
    setPartners(prev => prev.filter(p => p.id !== partnerId));
    setMetrics(prev => ({
      ...prev,
      pendingPartnersCount: Math.max(0, prev.pendingPartnersCount - 1)
    }));
    const newLog: AuditLog = {
      id: `l_${Date.now()}`,
      action: 'Partner Application Rejected',
      adminName: user?.name || 'Super Admin',
      timestamp: 'Just now',
      details: `Rejected onboarding application for ${target?.name || partnerId}.`,
      isAlert: false
    };
    setAuditLogs(prev => [newLog, ...prev]);
    showMessage(`Partner application rejected.`);
  };

  const togglePartnerSuspend = (partnerId: string) => {
    setPartners(prev => prev.map(p => {
      if (p.id === partnerId) {
        const nextStatus: PartnerStatus = p.status === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED';
        showMessage(`Partner ${p.name} marked as ${nextStatus}`);
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  const updateCommissionRate = (partnerId: string, newRate: number) => {
    setPartners(prev => prev.map(p => p.id === partnerId ? { ...p, commissionRate: newRate } : p));
    closeCommissionModal();
    const target = partners.find(p => p.id === partnerId);
    const newLog: AuditLog = {
      id: `l_${Date.now()}`,
      action: 'Commission Rate Updated',
      adminName: user?.name || 'Super Admin',
      timestamp: 'Just now',
      details: `Commission rate for ${target?.name} updated to ${newRate}%.`,
      isAlert: false
    };
    setAuditLogs(prev => [newLog, ...prev]);
    showMessage(`Commission rate updated to ${newRate}% for ${target?.name}`);
  };

  const addNewPartner = (
    name: string,
    category: string,
    owner: string,
    phone: string,
    location: string,
    fssai: string,
    commission: number
  ) => {
    const newPartner: Partner = {
      id: `p_${Date.now()}`,
      name,
      category,
      ownerName: owner,
      phone,
      location,
      fssaiNumber: fssai,
      commissionRate: commission,
      status: 'ACTIVE',
      joinedDate: 'Today',
      totalOrdersFulfilled: 0,
      monthlyGmv: 0,
      rating: 5.0
    };
    setPartners(prev => [newPartner, ...prev]);
    setMetrics(prev => ({ ...prev, marketPartners: prev.marketPartners + 1 }));
    setShowAddPartnerModal(false);
    showMessage(`Partner ${name} successfully onboarded!`);
  };

  const issueRefund = (orderId: string, amount?: number) => {
    const targetOrder = orders.find(o => o.id === orderId);
    const refundVal = amount ?? (targetOrder?.totalAmount || 0);

    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          orderStatus: 'REFUNDED',
          disputeStatus: 'RESOLVED_REFUND',
          refundAmount: refundVal
        };
      }
      return o;
    }));

    setMetrics(prev => ({
      ...prev,
      activeDisputesCount: Math.max(0, prev.activeDisputesCount - 1)
    }));

    closeDisputeModal();

    const newLog: AuditLog = {
      id: `l_${Date.now()}`,
      action: 'Customer Refund Issued',
      adminName: user?.name || 'Super Admin',
      timestamp: 'Just now',
      details: `₹${refundVal.toFixed(2)} refunded to customer wallet for Order #${targetOrder?.orderNumber}. Dispute marked resolved.`,
      isAlert: false
    };
    setAuditLogs(prev => [newLog, ...prev]);
    showMessage(`Refund of ₹${refundVal} processed successfully to customer wallet.`);
  };

  const dismissDispute = (orderId: string, note?: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          orderStatus: 'DELIVERED',
          disputeStatus: 'DISMISSED'
        };
      }
      return o;
    }));

    setMetrics(prev => ({
      ...prev,
      activeDisputesCount: Math.max(0, prev.activeDisputesCount - 1)
    }));

    closeDisputeModal();

    const newLog: AuditLog = {
      id: `l_${Date.now()}`,
      action: 'Dispute Dismissed',
      adminName: user?.name || 'Super Admin',
      timestamp: 'Just now',
      details: `Dispute on Order #${targetOrder?.orderNumber} dismissed after investigation. Note: ${note || 'Verified by Admin'}.`,
      isAlert: false
    };
    setAuditLogs(prev => [newLog, ...prev]);
    showMessage(`Dispute on Order #${targetOrder?.orderNumber} dismissed.`);
  };

  const markOrderDelivered = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, orderStatus: 'DELIVERED' } : o));
    showMessage(`Order marked as delivered!`);
  };

  const sendBroadcast = (title: string, body: string, audience: TargetAudience, isHighPriority: boolean) => {
    const recipients = audience === 'ALL_USERS' ? 1420 : audience === 'PARTNERS_ONLY' ? 48 : 32;
    const newBroadcast: BroadcastMessage = {
      id: `b_${Date.now()}`,
      title,
      body,
      targetAudience: audience,
      isHighPriority,
      sentAt: 'Just now',
      recipientCount: recipients
    };
    setBroadcasts(prev => [newBroadcast, ...prev]);
    setShowBroadcastModal(false);
    showMessage(`Broadcast sent to ${recipients} ${audience === 'ALL_USERS' ? 'users' : audience === 'PARTNERS_ONLY' ? 'partners' : 'fleet riders'}!`);
  };

  const addPromoCode = (
    code: string,
    description: string,
    discountPercent: number,
    maxDiscount: number,
    minOrder: number,
    expiry: string
  ) => {
    const newPromo: PromoCode = {
      id: `pr_${Date.now()}`,
      code: code.toUpperCase().trim(),
      description,
      discountPercent,
      maxDiscountRupees: maxDiscount,
      minOrderValue: minOrder,
      expiryDate: expiry,
      isActive: true,
      usageCount: 0
    };
    setPromoCodes(prev => [newPromo, ...prev]);
    setShowAddPromoModal(false);
    showMessage(`Promo Code ${code.toUpperCase()} published successfully!`);
  };

  const togglePromoStatus = (promoId: string) => {
    setPromoCodes(prev => prev.map(pr => {
      if (pr.id === promoId) {
        const next = !pr.isActive;
        showMessage(`Coupon ${pr.code} is now ${next ? 'Active' : 'Disabled'}`);
        return { ...pr, isActive: next };
      }
      return pr;
    }));
  };

  return (
    <AdminContext.Provider
      value={{
        user,
        isAuthenticated,
        selectedTab,
        isDarkMode,
        metrics,
        partners,
        orders,
        broadcasts,
        promoCodes,
        auditLogs,
        searchQuery,
        partnerFilter,
        orderFilter,
        userMessage,
        selectedOrderForDispute,
        selectedPartnerForCommission,
        showAddPartnerModal,
        showAddPromoModal,
        showBroadcastModal,
        showExportModal,
        login,
        logout,
        setSelectedTab,
        toggleDarkMode,
        setSearchQuery,
        setPartnerFilter,
        setOrderFilter,
        clearUserMessage,
        showMessage,
        openDisputeModal,
        closeDisputeModal,
        openCommissionModal,
        closeCommissionModal,
        setShowAddPartnerModal,
        setShowAddPromoModal,
        setShowBroadcastModal,
        setShowExportModal,
        approvePartner,
        rejectPartner,
        togglePartnerSuspend,
        updateCommissionRate,
        addNewPartner,
        issueRefund,
        dismissDispute,
        markOrderDelivered,
        sendBroadcast,
        addPromoCode,
        togglePromoStatus
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
};
