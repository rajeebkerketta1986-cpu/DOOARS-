import { Partner, Order, BroadcastMessage, PromoCode, AuditLog, DashboardMetrics } from '../types';

export const initialMetrics: DashboardMetrics = {
  totalCustomers: 1420,
  marketPartners: 48,
  deliveryFleet: 32,
  grossVolumeRupees: 342500.0,
  todayOrdersCount: 284,
  pendingPartnersCount: 3,
  activeDisputesCount: 1,
  activeRidersCount: 28,
};

export const initialPartners: Partner[] = [
  {
    id: "p1",
    name: "Green Valley Mart",
    category: "Daily Groceries & Essentials",
    ownerName: "Ramesh Roy",
    phone: "+91 98320 11223",
    location: "Madarihat, Dooars",
    fssaiNumber: "FSSAI-12822013000412",
    commissionRate: 10.0,
    status: "PENDING",
    joinedDate: "15 Aug 2026",
    totalOrdersFulfilled: 0,
    monthlyGmv: 0.0,
    rating: 0.0
  },
  {
    id: "p2",
    name: "Dooars Fresh Tea & Spices",
    category: "Organic Tea & Hill Spices",
    ownerName: "Binod Sharma",
    phone: "+91 94340 44556",
    location: "Birpara Town",
    fssaiNumber: "FSSAI-12821013000891",
    commissionRate: 12.5,
    status: "PENDING",
    joinedDate: "16 Aug 2026",
    totalOrdersFulfilled: 0,
    monthlyGmv: 0.0,
    rating: 0.0
  },
  {
    id: "p3",
    name: "Kanchenjunga Organic Dairy",
    category: "Pure Milk, Paneer & Ghee",
    ownerName: "Sunita Tamang",
    phone: "+91 97330 77889",
    location: "Hasimara Gate",
    fssaiNumber: "FSSAI-12823013001045",
    commissionRate: 8.0,
    status: "PENDING",
    joinedDate: "17 Aug 2026",
    totalOrdersFulfilled: 0,
    monthlyGmv: 0.0,
    rating: 0.0
  },
  {
    id: "p4",
    name: "Alipurduar Super Bazaar",
    category: "Supermarket & FMCG",
    ownerName: "Debashis Paul",
    phone: "+91 98000 33441",
    location: "Alipurduar Junction",
    fssaiNumber: "FSSAI-12819013000109",
    commissionRate: 12.0,
    status: "ACTIVE",
    joinedDate: "02 Feb 2025",
    totalOrdersFulfilled: 1420,
    monthlyGmv: 184500.0,
    rating: 4.8
  },
  {
    id: "p5",
    name: "Tea Garden Fresh Produce",
    category: "Fresh Farm Vegetables",
    ownerName: "Pradip Oraon",
    phone: "+91 94740 55662",
    location: "Jaldapara Eco Zone",
    fssaiNumber: "FSSAI-12820013000332",
    commissionRate: 10.0,
    status: "ACTIVE",
    joinedDate: "12 May 2025",
    totalOrdersFulfilled: 890,
    monthlyGmv: 92000.0,
    rating: 4.7
  },
  {
    id: "p6",
    name: "Siliguri Hill Bakers",
    category: "Bakery & Sweets",
    ownerName: "Arun Agarwal",
    phone: "+91 98321 88990",
    location: "Sevoke Road, Siliguri",
    fssaiNumber: "FSSAI-12818013000045",
    commissionRate: 15.0,
    status: "ACTIVE",
    joinedDate: "10 Nov 2024",
    totalOrdersFulfilled: 2150,
    monthlyGmv: 230000.0,
    rating: 4.9
  }
];

export const initialOrders: Order[] = [
  {
    id: "o1",
    orderNumber: "DDB-4419",
    customerName: "Ananya Mukherjee",
    customerPhone: "+91 98325 66778",
    deliveryAddress: "Quarter 14, Madarihat Tourist Lodge Road",
    items: [
      { id: "i1", productName: "Makaibari Organic Silver Green Tea (250g)", quantity: "1 unit", unitPrice: 450.0 },
      { id: "i2", productName: "Farm Fresh Desi Ghee (500ml)", quantity: "1 bottle", unitPrice: 650.0 },
      { id: "i3", productName: "Dooars Blossom Raw Honey (500g)", quantity: "1 jar", unitPrice: 350.0 }
    ],
    totalAmount: 1450.0,
    orderStatus: "DISPUTED",
    disputeStatus: "OPEN",
    disputeReason: "Customer reported Makaibari Tea seal broken & missing Honey jar in parcel.",
    assignedRiderName: "Vikram Barman",
    assignedRiderPhone: "+91 94348 22334",
    createdAt: "Today, 09:42 AM",
    paymentMode: "Prepaid UPI (Google Pay)"
  },
  {
    id: "o2",
    orderNumber: "DDB-4418",
    customerName: "Kalyan Ghosh",
    customerPhone: "+91 98001 99887",
    deliveryAddress: "Near Birpara Hospital Road, Word No. 4",
    items: [
      { id: "i4", productName: "Gobindobhog Rice (5kg)", quantity: "1 bag", unitPrice: 520.0 },
      { id: "i5", productName: "Mustard Oil Cold Pressed (2L)", quantity: "1 bottle", unitPrice: 380.0 }
    ],
    totalAmount: 900.0,
    orderStatus: "IN_TRANSIT",
    disputeStatus: "NONE",
    assignedRiderName: "Rahul Chettri",
    assignedRiderPhone: "+91 97334 11229",
    createdAt: "Today, 10:15 AM",
    paymentMode: "Cash on Delivery"
  },
  {
    id: "o3",
    orderNumber: "DDB-4415",
    customerName: "Sneha Roy",
    customerPhone: "+91 94750 44332",
    deliveryAddress: "Alipurduar Town, College Road",
    items: [
      { id: "i6", productName: "Organic Cardamom & Cinnamon Pack (200g)", quantity: "1 pack", unitPrice: 320.0 },
      { id: "i7", productName: "Alphonso Mango Squash (1L)", quantity: "2 bottles", unitPrice: 440.0 }
    ],
    totalAmount: 760.0,
    orderStatus: "DELIVERED",
    disputeStatus: "NONE",
    assignedRiderName: "Manoj Subba",
    assignedRiderPhone: "+91 98322 77665",
    createdAt: "Today, 08:30 AM",
    paymentMode: "Prepaid UPI"
  }
];

export const initialBroadcasts: BroadcastMessage[] = [
  {
    id: "b1",
    title: "🎉 Weekend Fresh Harvest Flash Sale!",
    body: "Flat ₹100 instant discount on all fresh organic tea and hill dairy baskets today. Use code DOOARS100 at checkout!",
    targetAudience: "ALL_USERS",
    isHighPriority: true,
    sentAt: "Today, 08:00 AM",
    recipientCount: 1420
  },
  {
    id: "b2",
    title: "📢 Monsoon Fleet Logistics Protocol",
    body: "Heavy rainfall alert in Madarihat & Hasimara corridors. Safe riding speeds enforced. All wet-weather rain gear dispatched.",
    targetAudience: "FLEET_ONLY",
    isHighPriority: true,
    sentAt: "Yesterday, 06:30 PM",
    recipientCount: 32
  },
  {
    id: "b3",
    title: "📦 Vendor Settlement Payouts Processed",
    body: "Bi-weekly merchant payouts for cycle Aug 1-15 have been credited to registered merchant bank accounts.",
    targetAudience: "PARTNERS_ONLY",
    isHighPriority: false,
    sentAt: "16 Aug 2026",
    recipientCount: 48
  }
];

export const initialPromoCodes: PromoCode[] = [
  {
    id: "pr1",
    code: "DOOARS100",
    description: "Flat ₹100 off on fresh vegetables and hill tea",
    discountPercent: 20,
    maxDiscountRupees: 100.0,
    minOrderValue: 499.0,
    expiryDate: "31 Aug 2026",
    isActive: true,
    usageCount: 342
  },
  {
    id: "pr2",
    code: "FREESHIP",
    description: "Free express doorstep delivery across all Dooars clusters",
    discountPercent: 100,
    maxDiscountRupees: 40.0,
    minOrderValue: 299.0,
    expiryDate: "15 Sep 2026",
    isActive: true,
    usageCount: 890
  },
  {
    id: "pr3",
    code: "TEA20",
    description: "Special 20% discount on single estate premium Dooars tea",
    discountPercent: 20,
    maxDiscountRupees: 150.0,
    minOrderValue: 699.0,
    expiryDate: "30 Sep 2026",
    isActive: true,
    usageCount: 178
  },
  {
    id: "pr4",
    code: "WELCOME50",
    description: "New user sign-up credit bonus on first cart checkout",
    discountPercent: 15,
    maxDiscountRupees: 50.0,
    minOrderValue: 199.0,
    expiryDate: "31 Dec 2026",
    isActive: false,
    usageCount: 512
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: "l1",
    action: "Dispute Flagged by System",
    adminName: "Automated Fraud Shield",
    timestamp: "Today, 09:43 AM",
    details: "Order #DDB-4419 flagged with item mismatch claim. Assigned priority attention.",
    isAlert: true
  },
  {
    id: "l2",
    action: "New Partner Application Received",
    adminName: "Portal Ingestion",
    timestamp: "17 Aug, 04:12 PM",
    details: "Kanchenjunga Organic Dairy submitted partner application for Hasimara cluster.",
    isAlert: false
  },
  {
    id: "l3",
    action: "Commission Rate Adjusted",
    adminName: "Rajeeb Kerketta (Super Admin)",
    timestamp: "16 Aug, 11:30 AM",
    details: "Adjusted platform commission for Siliguri Hill Bakers from 16.0% to 15.0%.",
    isAlert: false
  },
  {
    id: "l4",
    action: "System Security Audit Passed",
    adminName: "Cloud Guardian Bot",
    timestamp: "15 Aug, 12:00 AM",
    details: "Monthly enterprise ISO-27001 data compliance & SSL certificate rotation verified.",
    isAlert: false
  }
];
