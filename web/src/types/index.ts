export type AdminTab = 'dashboard' | 'partners' | 'orders' | 'marketing' | 'reports' | 'settings';

export type PartnerStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED';

export type OrderStatus = 'PROCESSING' | 'IN_TRANSIT' | 'DELIVERED' | 'DISPUTED' | 'CANCELLED' | 'REFUNDED';

export type DisputeStatus = 'OPEN' | 'RESOLVED_REFUND' | 'DISMISSED' | 'NONE';

export type TargetAudience = 'ALL_USERS' | 'PARTNERS_ONLY' | 'FLEET_ONLY';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
  hubLocation: string;
}

export interface Partner {
  id: string;
  name: string;
  category: string;
  ownerName: string;
  phone: string;
  location: string;
  fssaiNumber: string;
  commissionRate: number;
  status: PartnerStatus;
  joinedDate: string;
  totalOrdersFulfilled: number;
  monthlyGmv: number;
  rating: number;
}

export interface OrderItem {
  id: string;
  productName: string;
  quantity: string;
  unitPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  items: OrderItem[];
  totalAmount: number;
  orderStatus: OrderStatus;
  disputeStatus: DisputeStatus;
  disputeReason?: string;
  refundAmount?: number;
  assignedRiderName: string;
  assignedRiderPhone: string;
  createdAt: string;
  paymentMode: string;
}

export interface BroadcastMessage {
  id: string;
  title: string;
  body: string;
  targetAudience: TargetAudience;
  isHighPriority: boolean;
  sentAt: string;
  recipientCount: number;
}

export interface PromoCode {
  id: string;
  code: string;
  description: string;
  discountPercent: number;
  maxDiscountRupees: number;
  minOrderValue: number;
  expiryDate: string;
  isActive: boolean;
  usageCount: number;
}

export interface AuditLog {
  id: string;
  action: string;
  adminName: string;
  timestamp: string;
  details: string;
  isAlert: boolean;
}

export interface DashboardMetrics {
  totalCustomers: number;
  marketPartners: number;
  deliveryFleet: number;
  grossVolumeRupees: number;
  todayOrdersCount: number;
  pendingPartnersCount: number;
  activeDisputesCount: number;
  activeRidersCount: number;
}
