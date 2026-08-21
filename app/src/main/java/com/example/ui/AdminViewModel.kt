package com.example.ui

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.data.model.*
import com.example.data.repository.AdminRepository
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch

enum class PartnerFilterTab {
    ALL, PENDING, ACTIVE, SUSPENDED
}

enum class OrderFilterTab {
    ALL, DISPUTED, PROCESSING, IN_TRANSIT, DELIVERED
}

class AdminViewModel(
    private val repository: AdminRepository = AdminRepository()
) : ViewModel() {

    val isAuthenticated = repository.isAuthenticated
    val currentUser = repository.currentUser
    val partners = repository.partners
    val orders = repository.orders
    val broadcasts = repository.broadcasts
    val promoCodes = repository.promoCodes
    val auditLogs = repository.auditLogs

    private val _selectedTab = MutableStateFlow(AdminTab.DASHBOARD)
    val selectedTab: StateFlow<AdminTab> = _selectedTab.asStateFlow()

    private val _isDarkMode = MutableStateFlow(false)
    val isDarkMode: StateFlow<Boolean> = _isDarkMode.asStateFlow()

    private val _partnerFilter = MutableStateFlow(PartnerFilterTab.ALL)
    val partnerFilter: StateFlow<PartnerFilterTab> = _partnerFilter.asStateFlow()

    private val _orderFilter = MutableStateFlow(OrderFilterTab.ALL)
    val orderFilter: StateFlow<OrderFilterTab> = _orderFilter.asStateFlow()

    private val _searchQuery = MutableStateFlow("")
    val searchQuery: StateFlow<String> = _searchQuery.asStateFlow()

    private val _userMessage = MutableStateFlow<String?>(null)
    val userMessage: StateFlow<String?> = _userMessage.asStateFlow()

    // Dialog state
    var selectedOrderForDispute = MutableStateFlow<Order?>(null)
        private set

    var selectedPartnerForCommission = MutableStateFlow<Partner?>(null)
        private set

    var showAddPartnerDialog = MutableStateFlow(false)
        private set

    var showAddPromoDialog = MutableStateFlow(false)
        private set

    var showBroadcastDialog = MutableStateFlow(false)
        private set

    var showExportDialog = MutableStateFlow(false)
        private set

    val filteredPartners: StateFlow<List<Partner>> = combine(
        partners,
        partnerFilter,
        searchQuery
    ) { list, filter, query ->
        list.filter { partner ->
            val matchesFilter = when (filter) {
                PartnerFilterTab.ALL -> true
                PartnerFilterTab.PENDING -> partner.status == PartnerStatus.PENDING
                PartnerFilterTab.ACTIVE -> partner.status == PartnerStatus.ACTIVE
                PartnerFilterTab.SUSPENDED -> partner.status == PartnerStatus.SUSPENDED
            }
            val matchesQuery = query.isBlank() ||
                    partner.name.contains(query, ignoreCase = true) ||
                    partner.ownerName.contains(query, ignoreCase = true) ||
                    partner.location.contains(query, ignoreCase = true) ||
                    partner.category.contains(query, ignoreCase = true)
            matchesFilter && matchesQuery
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val filteredOrders: StateFlow<List<Order>> = combine(
        orders,
        orderFilter,
        searchQuery
    ) { list, filter, query ->
        list.filter { order ->
            val matchesFilter = when (filter) {
                OrderFilterTab.ALL -> true
                OrderFilterTab.DISPUTED -> order.orderStatus == OrderStatus.DISPUTED || order.disputeStatus == DisputeStatus.OPEN
                OrderFilterTab.PROCESSING -> order.orderStatus == OrderStatus.PROCESSING
                OrderFilterTab.IN_TRANSIT -> order.orderStatus == OrderStatus.IN_TRANSIT
                OrderFilterTab.DELIVERED -> order.orderStatus == OrderStatus.DELIVERED || order.orderStatus == OrderStatus.REFUNDED
            }
            val matchesQuery = query.isBlank() ||
                    order.orderNumber.contains(query, ignoreCase = true) ||
                    order.customerName.contains(query, ignoreCase = true) ||
                    order.assignedRiderName.contains(query, ignoreCase = true) ||
                    order.deliveryAddress.contains(query, ignoreCase = true)
            matchesFilter && matchesQuery
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val metrics: StateFlow<DashboardMetrics> = combine(
        partners,
        orders
    ) { partnerList, orderList ->
        val pendingCount = partnerList.count { it.status == PartnerStatus.PENDING }
        val disputesCount = orderList.count { it.orderStatus == OrderStatus.DISPUTED || it.disputeStatus == DisputeStatus.OPEN }
        DashboardMetrics(
            totalCustomers = 1420,
            marketPartners = partnerList.size,
            pendingPartnersCount = pendingCount,
            deliveryFleet = 32,
            activeRidersCount = 28,
            todayOrdersCount = orderList.size + 280,
            monthlyGrossVolume = 342500.0,
            monthlyCommission = 41100.0,
            activeDisputesCount = disputesCount
        )
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), DashboardMetrics())

    fun selectTab(tab: AdminTab) {
        _selectedTab.value = tab
    }

    fun toggleDarkMode() {
        _isDarkMode.value = !_isDarkMode.value
    }

    fun setPartnerFilter(filter: PartnerFilterTab) {
        _partnerFilter.value = filter
    }

    fun setOrderFilter(filter: OrderFilterTab) {
        _orderFilter.value = filter
    }

    fun updateSearchQuery(query: String) {
        _searchQuery.value = query
    }

    fun clearUserMessage() {
        _userMessage.value = null
    }

    fun showToast(msg: String) {
        _userMessage.value = msg
    }

    // Auth actions
    fun login(email: String, role: String = "super_admin"): Boolean {
        val success = repository.login(email, role)
        if (success) {
            _selectedTab.value = AdminTab.DASHBOARD
            showToast("Welcome to Dooars Daily Basket Command Center")
        } else {
            showToast("Access Denied: Super Admin role required")
        }
        return success
    }

    fun logout() {
        repository.logout()
        showToast("Super Admin signed out successfully")
    }

    // Partner actions
    fun approvePartner(partnerId: String) {
        repository.approvePartner(partnerId)
        showToast("Partner approved and activated successfully!")
    }

    fun rejectPartner(partnerId: String, reason: String = "Rejected by Super Admin") {
        repository.rejectPartner(partnerId, reason)
        showToast("Partner application rejected.")
    }

    fun togglePartnerSuspend(partnerId: String) {
        repository.togglePartnerSuspend(partnerId)
        showToast("Partner status updated.")
    }

    fun updateCommissionRate(partnerId: String, newRate: Double) {
        repository.updatePartnerCommission(partnerId, newRate)
        selectedPartnerForCommission.value = null
        showToast("Commission rate updated to $newRate%")
    }

    fun addNewPartner(
        name: String,
        category: String,
        ownerName: String,
        phone: String,
        location: String,
        fssaiNumber: String,
        commissionRate: Double
    ) {
        repository.addPartner(name, category, ownerName, phone, location, fssaiNumber, commissionRate)
        showAddPartnerDialog.value = false
        showToast("Partner '$name' onboarded successfully!")
    }

    // Order & Dispute actions
    fun issueRefund(orderId: String, amount: Double? = null) {
        repository.issueRefund(orderId, amount)
        selectedOrderForDispute.value = null
        showToast("Full refund issued to customer wallet.")
    }

    fun dismissDispute(orderId: String, reason: String = "Dispute resolved by Admin") {
        repository.dismissDispute(orderId, reason)
        selectedOrderForDispute.value = null
        showToast("Dispute closed successfully.")
    }

    fun markOrderDelivered(orderId: String) {
        repository.updateOrderStatus(orderId, OrderStatus.DELIVERED)
        showToast("Order marked as Delivered.")
    }

    fun reassignRider(orderId: String, riderName: String, riderPhone: String) {
        repository.reassignRider(orderId, riderName, riderPhone)
        showToast("Order reassigned to rider $riderName.")
    }

    // Broadcast actions
    fun sendBroadcast(title: String, body: String, audience: TargetAudience, isHighPriority: Boolean) {
        repository.sendBroadcast(title, body, audience, isHighPriority)
        showBroadcastDialog.value = false
        showToast("Broadcast push notification sent to ${audience.label}!")
    }

    // Promo actions
    fun addPromoCode(
        code: String,
        description: String,
        discountPercent: Int,
        maxDiscountRupees: Double,
        minOrderValue: Double,
        expiryDate: String
    ) {
        repository.addPromoCode(code, description, discountPercent, maxDiscountRupees, minOrderValue, expiryDate)
        showAddPromoDialog.value = false
        showToast("Coupon '$code' activated!")
    }

    fun togglePromoStatus(promoId: String) {
        repository.togglePromoStatus(promoId)
        showToast("Coupon status updated.")
    }

    // Dialog controls
    fun openDisputeDialog(order: Order) {
        selectedOrderForDispute.value = order
    }

    fun closeDisputeDialog() {
        selectedOrderForDispute.value = null
    }

    fun openCommissionDialog(partner: Partner) {
        selectedPartnerForCommission.value = partner
    }

    fun closeCommissionDialog() {
        selectedPartnerForCommission.value = null
    }

    fun setAddPartnerDialogVisible(visible: Boolean) {
        showAddPartnerDialog.value = visible
    }

    fun setAddPromoDialogVisible(visible: Boolean) {
        showAddPromoDialog.value = visible
    }

    fun setBroadcastDialogVisible(visible: Boolean) {
        showBroadcastDialog.value = visible
    }

    fun setExportDialogVisible(visible: Boolean) {
        showExportDialog.value = visible
    }
}
