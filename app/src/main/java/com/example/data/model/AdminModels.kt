package com.example.data.model

enum class PartnerStatus(val label: String) {
    PENDING("Pending Approval"),
    ACTIVE("Active & Verified"),
    SUSPENDED("Suspended")
}

enum class OrderStatus(val label: String) {
    PROCESSING("Processing"),
    IN_TRANSIT("Out for Delivery"),
    DELIVERED("Delivered"),
    DISPUTED("Disputed"),
    CANCELLED("Cancelled"),
    REFUNDED("Refunded")
}

enum class DisputeStatus(val label: String) {
    NONE("No Dispute"),
    OPEN("Pending Resolution"),
    RESOLVED_REFUND("Refund Issued"),
    DISMISSED("Dispute Dismissed")
}

enum class TargetAudience(val label: String) {
    ALL_USERS("All App Users (1,420)"),
    PARTNERS_ONLY("Market Partners (48)"),
    FLEET_ONLY("Delivery Fleet (32)")
}

data class OrderItem(
    val productName: String,
    val quantity: String,
    val unitPrice: Double
)

data class Order(
    val id: String,
    val orderNumber: String,
    val customerName: String,
    val customerPhone: String,
    val deliveryAddress: String,
    val items: List<OrderItem>,
    val totalAmount: Double,
    val paymentMode: String,
    val orderStatus: OrderStatus,
    val timestamp: String,
    val assignedRiderName: String,
    val assignedRiderPhone: String,
    val disputeReason: String? = null,
    val disputeStatus: DisputeStatus = DisputeStatus.NONE,
    val refundAmount: Double = 0.0
)

data class Partner(
    val id: String,
    val name: String,
    val category: String,
    val ownerName: String,
    val phone: String,
    val location: String,
    val fssaiNumber: String,
    val fssaiVerified: Boolean,
    val commissionRate: Double,
    val rating: Double,
    val monthlyGmv: Double,
    val status: PartnerStatus,
    val joinedDate: String,
    val activeProductsCount: Int
)

data class BroadcastMessage(
    val id: String,
    val title: String,
    val body: String,
    val targetAudience: TargetAudience,
    val sentAt: String,
    val recipientCount: Int,
    val isHighPriority: Boolean
)

data class PromoCode(
    val id: String,
    val code: String,
    val description: String,
    val discountPercent: Int,
    val maxDiscountRupees: Double,
    val minOrderValue: Double,
    val isActive: Boolean,
    val usageCount: Int,
    val expiryDate: String
)

data class AuditLog(
    val id: String,
    val action: String,
    val details: String,
    val timestamp: String,
    val adminName: String = "Rajeeb Kerketta (Super Admin)",
    val isAlert: Boolean = false
)

data class DashboardMetrics(
    val totalCustomers: Int = 1420,
    val marketPartners: Int = 48,
    val pendingPartnersCount: Int = 3,
    val deliveryFleet: Int = 32,
    val activeRidersCount: Int = 28,
    val todayOrdersCount: Int = 284,
    val monthlyGrossVolume: Double = 342500.0,
    val monthlyCommission: Double = 41100.0,
    val activeDisputesCount: Int = 1
)

data class AdminUser(
    val uid: String = "super_admin_001",
    val name: String = "Rajeeb Kerketta",
    val email: String = "admin@dooarsbasket.com",
    val role: String = "super_admin",
    val isVerified: Boolean = true
)

enum class AdminTab(val title: String, val icon: String) {
    DASHBOARD("Dashboard", "admin_panel_settings"),
    PARTNERS("Partners", "storefront"),
    ORDERS("Orders", "orders"),
    MARKETING("Marketing", "campaign"),
    REPORTS("Reports", "analytics"),
    SETTINGS("Profile", "account_circle")
}
