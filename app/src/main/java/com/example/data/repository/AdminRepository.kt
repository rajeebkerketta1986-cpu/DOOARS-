package com.example.data.repository

import com.example.data.model.*
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import java.text.SimpleDateFormat
import java.util.*

class AdminRepository {

    private val timeFormat = SimpleDateFormat("dd MMM yyyy, hh:mm a", Locale.getDefault())
    private val shortDateFormat = SimpleDateFormat("dd MMM yyyy", Locale.getDefault())

    private fun getCurrentTimestamp(): String = timeFormat.format(Date())

    private val _currentUser = MutableStateFlow<AdminUser?>(
        AdminUser(
            uid = "super_admin_001",
            name = "Rajeeb Kerketta",
            email = "admin@dooarsbasket.com",
            role = "super_admin",
            isVerified = true
        )
    )
    val currentUser: StateFlow<AdminUser?> = _currentUser.asStateFlow()

    private val _isAuthenticated = MutableStateFlow(true)
    val isAuthenticated: StateFlow<Boolean> = _isAuthenticated.asStateFlow()

    private val _partners = MutableStateFlow<List<Partner>>(createInitialPartners())
    val partners: StateFlow<List<Partner>> = _partners.asStateFlow()

    private val _orders = MutableStateFlow<List<Order>>(createInitialOrders())
    val orders: StateFlow<List<Order>> = _orders.asStateFlow()

    private val _broadcasts = MutableStateFlow<List<BroadcastMessage>>(createInitialBroadcasts())
    val broadcasts: StateFlow<List<BroadcastMessage>> = _broadcasts.asStateFlow()

    private val _promoCodes = MutableStateFlow<List<PromoCode>>(createInitialPromoCodes())
    val promoCodes: StateFlow<List<PromoCode>> = _promoCodes.asStateFlow()

    private val _auditLogs = MutableStateFlow<List<AuditLog>>(createInitialAuditLogs())
    val auditLogs: StateFlow<List<AuditLog>> = _auditLogs.asStateFlow()

    fun login(email: String, role: String = "super_admin"): Boolean {
        if (role == "super_admin" || email.contains("admin", ignoreCase = true)) {
            _currentUser.value = AdminUser(
                uid = "adm_" + System.currentTimeMillis().toString().takeLast(6),
                name = if (email.contains("rajeeb", ignoreCase = true)) "Rajeeb Kerketta" else "Super Administrator",
                email = email,
                role = "super_admin",
                isVerified = true
            )
            _isAuthenticated.value = true
            addAuditLog("Super Admin Authenticated", "Session established for $email")
            return true
        }
        return false
    }

    fun logout() {
        _isAuthenticated.value = false
        _currentUser.value = null
        addAuditLog("Super Admin Logout", "Admin signed out from command center")
    }

    // Partner Operations
    fun approvePartner(partnerId: String) {
        _partners.update { list ->
            list.map { partner ->
                if (partner.id == partnerId) {
                    partner.copy(status = PartnerStatus.ACTIVE, fssaiVerified = true)
                } else partner
            }
        }
        val p = _partners.value.find { it.id == partnerId }
        addAuditLog("Partner Approved", "Activated partner: ${p?.name ?: partnerId} (FSSAI Verified)")
    }

    fun rejectPartner(partnerId: String, reason: String = "Application rejected by Super Admin") {
        val p = _partners.value.find { it.id == partnerId }
        _partners.update { list ->
            list.filterNot { it.id == partnerId }
        }
        addAuditLog("Partner Application Rejected", "Rejected ${p?.name ?: partnerId}. Reason: $reason", isAlert = true)
    }

    fun togglePartnerSuspend(partnerId: String) {
        _partners.update { list ->
            list.map { partner ->
                if (partner.id == partnerId) {
                    val newStatus = if (partner.status == PartnerStatus.SUSPENDED) PartnerStatus.ACTIVE else PartnerStatus.SUSPENDED
                    partner.copy(status = newStatus)
                } else partner
            }
        }
        val p = _partners.value.find { it.id == partnerId }
        addAuditLog("Partner Status Modified", "Updated status of ${p?.name} to ${p?.status?.label}")
    }

    fun updatePartnerCommission(partnerId: String, newRate: Double) {
        _partners.update { list ->
            list.map { partner ->
                if (partner.id == partnerId) {
                    partner.copy(commissionRate = newRate)
                } else partner
            }
        }
        val p = _partners.value.find { it.id == partnerId }
        addAuditLog("Commission Rate Adjusted", "Set commission for ${p?.name} to $newRate%")
    }

    fun addPartner(
        name: String,
        category: String,
        ownerName: String,
        phone: String,
        location: String,
        fssaiNumber: String,
        commissionRate: Double
    ) {
        val newPartner = Partner(
            id = "PART-" + (100 + _partners.value.size + 1),
            name = name,
            category = category,
            ownerName = ownerName,
            phone = phone,
            location = location,
            fssaiNumber = fssaiNumber,
            fssaiVerified = true,
            commissionRate = commissionRate,
            rating = 5.0,
            monthlyGmv = 0.0,
            status = PartnerStatus.ACTIVE,
            joinedDate = shortDateFormat.format(Date()),
            activeProductsCount = 12
        )
        _partners.update { listOf(newPartner) + it }
        addAuditLog("New Partner Onboarded", "Registered and verified $name in $location")
    }

    // Order & Dispute Operations
    fun issueRefund(orderId: String, amount: Double? = null) {
        _orders.update { list ->
            list.map { order ->
                if (order.id == orderId) {
                    val refundVal = amount ?: order.totalAmount
                    order.copy(
                        orderStatus = OrderStatus.REFUNDED,
                        disputeStatus = DisputeStatus.RESOLVED_REFUND,
                        refundAmount = refundVal
                    )
                } else order
            }
        }
        val o = _orders.value.find { it.id == orderId }
        addAuditLog("Wallet Refund Issued", "Processed ₹${o?.refundAmount ?: amount} refund to ${o?.customerName} for ${o?.orderNumber}")
    }

    fun dismissDispute(orderId: String, dismissalNotes: String = "Dispute dismissed after verification") {
        _orders.update { list ->
            list.map { order ->
                if (order.id == orderId) {
                    order.copy(
                        orderStatus = OrderStatus.DELIVERED,
                        disputeStatus = DisputeStatus.DISMISSED
                    )
                } else order
            }
        }
        val o = _orders.value.find { it.id == orderId }
        addAuditLog("Dispute Dismissed", "Closed dispute on ${o?.orderNumber}: $dismissalNotes")
    }

    fun updateOrderStatus(orderId: String, newStatus: OrderStatus) {
        _orders.update { list ->
            list.map { order ->
                if (order.id == orderId) {
                    order.copy(orderStatus = newStatus)
                } else order
            }
        }
        val o = _orders.value.find { it.id == orderId }
        addAuditLog("Order Status Updated", "Order ${o?.orderNumber} marked as ${newStatus.label}")
    }

    fun reassignRider(orderId: String, newRiderName: String, newRiderPhone: String) {
        _orders.update { list ->
            list.map { order ->
                if (order.id == orderId) {
                    order.copy(assignedRiderName = newRiderName, assignedRiderPhone = newRiderPhone)
                } else order
            }
        }
        val o = _orders.value.find { it.id == orderId }
        addAuditLog("Rider Reassigned", "Assigned $newRiderName to order ${o?.orderNumber}")
    }

    // Broadcast Operations
    fun sendBroadcast(title: String, body: String, audience: TargetAudience, isHighPriority: Boolean) {
        val recipientCount = when (audience) {
            TargetAudience.ALL_USERS -> 1420
            TargetAudience.PARTNERS_ONLY -> _partners.value.size
            TargetAudience.FLEET_ONLY -> 32
        }
        val newBroadcast = BroadcastMessage(
            id = "BC-" + System.currentTimeMillis().toString().takeLast(5),
            title = title,
            body = body,
            targetAudience = audience,
            sentAt = getCurrentTimestamp(),
            recipientCount = recipientCount,
            isHighPriority = isHighPriority
        )
        _broadcasts.update { listOf(newBroadcast) + it }
        addAuditLog("Push Broadcast Dispatched", "\"$title\" sent to ${audience.label} ($recipientCount recipients)")
    }

    // Promo Operations
    fun addPromoCode(
        code: String,
        description: String,
        discountPercent: Int,
        maxDiscountRupees: Double,
        minOrderValue: Double,
        expiryDate: String
    ) {
        val newPromo = PromoCode(
            id = "PROMO-" + (100 + _promoCodes.value.size + 1),
            code = code.uppercase().trim(),
            description = description,
            discountPercent = discountPercent,
            maxDiscountRupees = maxDiscountRupees,
            minOrderValue = minOrderValue,
            isActive = true,
            usageCount = 0,
            expiryDate = expiryDate
        )
        _promoCodes.update { listOf(newPromo) + it }
        addAuditLog("Promo Code Created", "Created active coupon ${newPromo.code} ($discountPercent% off)")
    }

    fun togglePromoStatus(promoId: String) {
        _promoCodes.update { list ->
            list.map { promo ->
                if (promo.id == promoId) {
                    promo.copy(isActive = !promo.isActive)
                } else promo
            }
        }
    }

    private fun addAuditLog(action: String, details: String, isAlert: Boolean = false) {
        val log = AuditLog(
            id = "LOG-" + System.currentTimeMillis().toString().takeLast(6),
            action = action,
            details = details,
            timestamp = getCurrentTimestamp(),
            adminName = _currentUser.value?.name ?: "Super Admin",
            isAlert = isAlert
        )
        _auditLogs.update { listOf(log) + it }
    }

    private fun createInitialPartners(): List<Partner> {
        return listOf(
            Partner(
                id = "PART-101",
                name = "Green Valley Mart (Grocery)",
                category = "Daily Groceries & Essentials",
                ownerName = "Ramesh Roy",
                phone = "+91 98321 44510",
                location = "Madarihat Market, Dooars",
                fssaiNumber = "FSSAI-12822013000841",
                fssaiVerified = false,
                commissionRate = 10.0,
                rating = 4.7,
                monthlyGmv = 84500.0,
                status = PartnerStatus.PENDING,
                joinedDate = "15 Aug 2026",
                activeProductsCount = 142
            ),
            Partner(
                id = "PART-102",
                name = "Dooars Fresh Tea & Spices",
                category = "Organic Tea & Hill Spices",
                ownerName = "Ananya Mukherjee",
                phone = "+91 97330 88219",
                location = "Hasimara Station Road",
                fssaiNumber = "FSSAI-12823014001192",
                fssaiVerified = false,
                commissionRate = 12.0,
                rating = 4.9,
                monthlyGmv = 62000.0,
                status = PartnerStatus.PENDING,
                joinedDate = "16 Aug 2026",
                activeProductsCount = 56
            ),
            Partner(
                id = "PART-103",
                name = "Himalayan Organic Dairy",
                category = "Pure Milk, Paneer & Ghee",
                ownerName = "Bikash Chhetri",
                phone = "+91 94340 77123",
                location = "Birpara Central Chowk",
                fssaiNumber = "FSSAI-12821012000450",
                fssaiVerified = false,
                commissionRate = 8.0,
                rating = 4.8,
                monthlyGmv = 51200.0,
                status = PartnerStatus.PENDING,
                joinedDate = "17 Aug 2026",
                activeProductsCount = 28
            ),
            Partner(
                id = "PART-104",
                name = "Alipurduar Super Store",
                category = "Supermarket & FMCG",
                ownerName = "Pranab Sarkar",
                phone = "+91 98324 11200",
                location = "Buxa Feeder Road, Alipurduar",
                fssaiNumber = "FSSAI-12820011000320",
                fssaiVerified = true,
                commissionRate = 10.0,
                rating = 4.6,
                monthlyGmv = 145000.0,
                status = PartnerStatus.ACTIVE,
                joinedDate = "10 Jan 2026",
                activeProductsCount = 380
            ),
            Partner(
                id = "PART-105",
                name = "Siliguri Wholesale Provisions",
                category = "Grains, Pulses & Oils",
                ownerName = "Sunil Agarwal",
                phone = "+91 94341 55670",
                location = "Sevoke Road, Siliguri",
                fssaiNumber = "FSSAI-12819010000105",
                fssaiVerified = true,
                commissionRate = 9.0,
                rating = 4.9,
                monthlyGmv = 210000.0,
                status = PartnerStatus.ACTIVE,
                joinedDate = "05 Dec 2025",
                activeProductsCount = 420
            ),
            Partner(
                id = "PART-106",
                name = "Jaldapara Farm Fresh Veggies",
                category = "Fresh Farm Vegetables & Fruits",
                ownerName = "Debashis Barman",
                phone = "+91 96472 33491",
                location = "Jaldapara Eco Road",
                fssaiNumber = "FSSAI-12822013000912",
                fssaiVerified = true,
                commissionRate = 11.0,
                rating = 4.8,
                monthlyGmv = 94000.0,
                status = PartnerStatus.ACTIVE,
                joinedDate = "22 Feb 2026",
                activeProductsCount = 74
            ),
            Partner(
                id = "PART-107",
                name = "Cooch Behar Sweets & Bakery",
                category = "Traditional Sweets & Breads",
                ownerName = "Subhash Ghosh",
                phone = "+91 98327 99014",
                location = "Palace Road, Cooch Behar",
                fssaiNumber = "FSSAI-12821012000673",
                fssaiVerified = true,
                commissionRate = 14.0,
                rating = 4.5,
                monthlyGmv = 38000.0,
                status = PartnerStatus.SUSPENDED,
                joinedDate = "14 Mar 2026",
                activeProductsCount = 45
            )
        )
    }

    private fun createInitialOrders(): List<Order> {
        return listOf(
            Order(
                id = "ORD-4419",
                orderNumber = "DDB-4419",
                customerName = "Priya Sharma",
                customerPhone = "+91 98320 12345",
                deliveryAddress = "House 42, Tea Estate Colony, Madarihat",
                items = listOf(
                    OrderItem("Dooars Premium CTC Tea", "500g x 2", 480.0),
                    OrderItem("Himalayan Organic Ghee", "500ml", 520.0),
                    OrderItem("Gobindobhog Rice", "5kg", 450.0)
                ),
                totalAmount = 1450.0,
                paymentMode = "UPI (PhonePe)",
                orderStatus = OrderStatus.DISPUTED,
                timestamp = "Today, 10:15 AM",
                assignedRiderName = "Rahul Das",
                assignedRiderPhone = "+91 98325 67890",
                disputeReason = "Customer reported missing 1 packet of Dooars Premium Tea in the delivered parcel.",
                disputeStatus = DisputeStatus.OPEN
            ),
            Order(
                id = "ORD-4420",
                orderNumber = "DDB-4420",
                customerName = "Amitabh Sen",
                customerPhone = "+91 94340 88990",
                deliveryAddress = "Ward 4, Near Forest Checkpost, Hasimara",
                items = listOf(
                    OrderItem("Farm Fresh Cow Milk", "2L", 120.0),
                    OrderItem("Aashirvaad Shudh Chakki Atta", "10kg", 440.0),
                    OrderItem("Fortune Mustard Oil", "2L", 310.0),
                    OrderItem("Fresh Potatoes & Onions Combo", "5kg", 180.0)
                ),
                totalAmount = 1050.0,
                paymentMode = "Cash on Delivery",
                orderStatus = OrderStatus.IN_TRANSIT,
                timestamp = "Today, 11:30 AM",
                assignedRiderName = "Suresh Oraon",
                assignedRiderPhone = "+91 97334 55123"
            ),
            Order(
                id = "ORD-4421",
                orderNumber = "DDB-4421",
                customerName = "Kavita Thapa",
                customerPhone = "+91 96470 33112",
                deliveryAddress = "Binnaguri Cantonment Gate 2, Birpara",
                items = listOf(
                    OrderItem("Dooars Organic Green Cardamom", "100g", 280.0),
                    OrderItem("Wild Blossom Honey", "400g", 360.0),
                    OrderItem("Local Country Eggs", "Pack of 12", 140.0)
                ),
                totalAmount = 780.0,
                paymentMode = "Google Pay",
                orderStatus = OrderStatus.PROCESSING,
                timestamp = "Today, 11:55 AM",
                assignedRiderName = "Manish Roy",
                assignedRiderPhone = "+91 98329 00412"
            ),
            Order(
                id = "ORD-4418",
                orderNumber = "DDB-4418",
                customerName = "Sanjay Agarwal",
                customerPhone = "+91 98322 44771",
                deliveryAddress = "College Road, Alipurduar Town",
                items = listOf(
                    OrderItem("Basmati Rozana Rice", "5kg", 390.0),
                    OrderItem("Tata Salt + Everest Turmeric", "1 Combo", 85.0),
                    OrderItem("Tata Sampann Toor Dal", "2kg", 340.0)
                ),
                totalAmount = 815.0,
                paymentMode = "Paytm UPI",
                orderStatus = OrderStatus.DELIVERED,
                timestamp = "Today, 09:40 AM",
                assignedRiderName = "Rahul Das",
                assignedRiderPhone = "+91 98325 67890"
            ),
            Order(
                id = "ORD-4417",
                orderNumber = "DDB-4417",
                customerName = "Meenakshi Dey",
                customerPhone = "+91 94344 11223",
                deliveryAddress = "Sevoke Bazar, Siliguri",
                items = listOf(
                    OrderItem("Fresh Paneer", "1kg", 360.0),
                    OrderItem("Amul Butter", "500g", 275.0),
                    OrderItem("Green Peas & Broccoli", "1kg", 190.0)
                ),
                totalAmount = 825.0,
                paymentMode = "UPI",
                orderStatus = OrderStatus.DELIVERED,
                timestamp = "Yesterday, 06:10 PM",
                assignedRiderName = "Deepak Chetri",
                assignedRiderPhone = "+91 97330 99881"
            )
        )
    }

    private fun createInitialBroadcasts(): List<BroadcastMessage> {
        return listOf(
            BroadcastMessage(
                id = "BC-901",
                title = "🎉 Weekend Fresh Dooars Harvest Mega Sale!",
                body = "Enjoy flat ₹100 off on fresh vegetables, premium hill teas & local dairy this Saturday & Sunday. Use code DOOARS100!",
                targetAudience = TargetAudience.ALL_USERS,
                sentAt = "17 Aug 2026, 06:00 PM",
                recipientCount = 1420,
                isHighPriority = true
            ),
            BroadcastMessage(
                id = "BC-902",
                title = "📢 Partner Notice: Monsoon Delivery Guidelines",
                body = "Please ensure all dry grocery packages and tea boxes are double-sealed in waterproof eco-pouches during heavy rain hours.",
                targetAudience = TargetAudience.PARTNERS_ONLY,
                sentAt = "16 Aug 2026, 02:30 PM",
                recipientCount = 48,
                isHighPriority = false
            ),
            BroadcastMessage(
                id = "BC-903",
                title = "🛵 Fleet Alert: Rain Surge Incentive Active",
                body = "Earn extra ₹25 per completed order in Madarihat & Birpara zones during afternoon delivery slots.",
                targetAudience = TargetAudience.FLEET_ONLY,
                sentAt = "15 Aug 2026, 11:00 AM",
                recipientCount = 32,
                isHighPriority = true
            )
        )
    }

    private fun createInitialPromoCodes(): List<PromoCode> {
        return listOf(
            PromoCode(
                id = "PROMO-101",
                code = "DOOARS100",
                description = "Flat ₹100 Off on orders above ₹699",
                discountPercent = 15,
                maxDiscountRupees = 100.0,
                minOrderValue = 699.0,
                isActive = true,
                usageCount = 312,
                expiryDate = "31 Aug 2026"
            ),
            PromoCode(
                id = "PROMO-102",
                code = "FREESHP",
                description = "Free express delivery across Dooars & Siliguri",
                discountPercent = 100,
                maxDiscountRupees = 49.0,
                minOrderValue = 499.0,
                isActive = true,
                usageCount = 540,
                expiryDate = "15 Sep 2026"
            ),
            PromoCode(
                id = "PROMO-103",
                code = "TEA20",
                description = "20% Off on pure organic CTC & Orthodox teas",
                discountPercent = 20,
                maxDiscountRupees = 150.0,
                minOrderValue = 399.0,
                isActive = true,
                usageCount = 184,
                expiryDate = "30 Sep 2026"
            ),
            PromoCode(
                id = "PROMO-104",
                code = "WELCOME50",
                description = "First order welcome discount",
                discountPercent = 25,
                maxDiscountRupees = 50.0,
                minOrderValue = 299.0,
                isActive = false,
                usageCount = 720,
                expiryDate = "31 Jul 2026"
            )
        )
    }

    private fun createInitialAuditLogs(): List<AuditLog> {
        return listOf(
            AuditLog(
                id = "LOG-001",
                action = "Super Admin Login",
                details = "Authenticated from IP 103.120.45.12 with Super Admin role",
                timestamp = "Today, 08:30 AM"
            ),
            AuditLog(
                id = "LOG-002",
                action = "Dispute Flagged",
                details = "Order #DDB-4419 marked for review (missing items claim)",
                timestamp = "Today, 10:20 AM",
                isAlert = true
            ),
            AuditLog(
                id = "LOG-003",
                action = "Partner Application Received",
                details = "Green Valley Mart submitted FSSAI license for Madarihat branch",
                timestamp = "Yesterday, 04:15 PM"
            )
        )
    }
}
