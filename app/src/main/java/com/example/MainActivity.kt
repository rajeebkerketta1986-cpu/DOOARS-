package com.example

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.*
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.data.model.AdminTab
import com.example.ui.AdminViewModel
import com.example.ui.components.*
import com.example.ui.screens.*
import com.example.ui.theme.DooarsAdminTheme
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val viewModel: AdminViewModel = viewModel()
            val isDarkMode by viewModel.isDarkMode.collectAsStateWithLifecycle()

            DooarsAdminTheme(darkTheme = isDarkMode) {
                AdminAppContent(viewModel = viewModel)
            }
        }
    }
}

@Composable
fun AdminAppContent(
    viewModel: AdminViewModel,
    modifier: Modifier = Modifier
) {
    val isAuthenticated by viewModel.isAuthenticated.collectAsStateWithLifecycle()
    val currentUser by viewModel.currentUser.collectAsStateWithLifecycle()
    val selectedTab by viewModel.selectedTab.collectAsStateWithLifecycle()
    val isDarkMode by viewModel.isDarkMode.collectAsStateWithLifecycle()
    val userMessage by viewModel.userMessage.collectAsStateWithLifecycle()

    val metrics by viewModel.metrics.collectAsStateWithLifecycle()
    val filteredPartners by viewModel.filteredPartners.collectAsStateWithLifecycle()
    val filteredOrders by viewModel.filteredOrders.collectAsStateWithLifecycle()
    val broadcasts by viewModel.broadcasts.collectAsStateWithLifecycle()
    val promoCodes by viewModel.promoCodes.collectAsStateWithLifecycle()
    val auditLogs by viewModel.auditLogs.collectAsStateWithLifecycle()

    val partnerFilter by viewModel.partnerFilter.collectAsStateWithLifecycle()
    val orderFilter by viewModel.orderFilter.collectAsStateWithLifecycle()
    val searchQuery by viewModel.searchQuery.collectAsStateWithLifecycle()

    val selectedOrderForDispute by viewModel.selectedOrderForDispute.collectAsStateWithLifecycle()
    val selectedPartnerForCommission by viewModel.selectedPartnerForCommission.collectAsStateWithLifecycle()
    val showAddPartnerDialog by viewModel.showAddPartnerDialog.collectAsStateWithLifecycle()
    val showAddPromoDialog by viewModel.showAddPromoDialog.collectAsStateWithLifecycle()
    val showBroadcastDialog by viewModel.showBroadcastDialog.collectAsStateWithLifecycle()
    val showExportDialog by viewModel.showExportDialog.collectAsStateWithLifecycle()

    val snackbarHostState = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()

    LaunchedEffect(userMessage) {
        userMessage?.let { msg ->
            snackbarHostState.showSnackbar(msg)
            viewModel.clearUserMessage()
        }
    }

    if (!isAuthenticated) {
        AuthScreen(
            onLoginSuccess = { email, role ->
                viewModel.login(email, role)
            }
        )
    } else {
        Scaffold(
            topBar = {
                AdminTopBar(
                    isDarkMode = isDarkMode,
                    onToggleDarkMode = { viewModel.toggleDarkMode() },
                    pendingAlertsCount = metrics.pendingPartnersCount + metrics.activeDisputesCount,
                    onOpenProfile = { viewModel.selectTab(AdminTab.SETTINGS) }
                )
            },
            bottomBar = {
                AdminBottomBar(
                    currentTab = selectedTab,
                    onTabSelected = { viewModel.selectTab(it) }
                )
            },
            snackbarHost = { SnackbarHost(hostState = snackbarHostState) },
            containerColor = MaterialTheme.colorScheme.background,
            modifier = modifier.fillMaxSize()
        ) { innerPadding ->
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding)
            ) {
                Crossfade(
                    targetState = selectedTab,
                    label = "TabTransition"
                ) { tab ->
                    when (tab) {
                        AdminTab.DASHBOARD -> DashboardScreen(
                            metrics = metrics,
                            pendingPartners = filteredPartners.filter { it.status == com.example.data.model.PartnerStatus.PENDING },
                            disputedOrders = filteredOrders.filter { it.orderStatus == com.example.data.model.OrderStatus.DISPUTED || it.disputeStatus == com.example.data.model.DisputeStatus.OPEN },
                            onNavigateToPartners = { viewModel.selectTab(AdminTab.PARTNERS) },
                            onNavigateToOrders = { viewModel.selectTab(AdminTab.ORDERS) },
                            onNavigateToMarketing = { viewModel.selectTab(AdminTab.MARKETING) },
                            onNavigateToReports = { viewModel.selectTab(AdminTab.REPORTS) },
                            onOpenAddPartner = { viewModel.setAddPartnerDialogVisible(true) },
                            onOpenBroadcast = { viewModel.setBroadcastDialogVisible(true) },
                            onResolveDispute = { order -> viewModel.openDisputeDialog(order) }
                        )

                        AdminTab.PARTNERS -> PartnersScreen(
                            partners = filteredPartners,
                            activeFilter = partnerFilter,
                            onFilterChanged = { viewModel.setPartnerFilter(it) },
                            searchQuery = searchQuery,
                            onSearchChanged = { viewModel.updateSearchQuery(it) },
                            onApprovePartner = { viewModel.approvePartner(it) },
                            onRejectPartner = { viewModel.rejectPartner(it) },
                            onToggleSuspend = { viewModel.togglePartnerSuspend(it) },
                            onEditCommission = { partner -> viewModel.openCommissionDialog(partner) },
                            onOpenAddPartner = { viewModel.setAddPartnerDialogVisible(true) }
                        )

                        AdminTab.ORDERS -> OrdersScreen(
                            orders = filteredOrders,
                            activeFilter = orderFilter,
                            onFilterChanged = { viewModel.setOrderFilter(it) },
                            searchQuery = searchQuery,
                            onSearchChanged = { viewModel.updateSearchQuery(it) },
                            onOpenDisputeDialog = { order -> viewModel.openDisputeDialog(order) },
                            onQuickRefund = { orderId -> viewModel.issueRefund(orderId) },
                            onQuickDismiss = { orderId -> viewModel.dismissDispute(orderId) },
                            onMarkDelivered = { orderId -> viewModel.markOrderDelivered(orderId) }
                        )

                        AdminTab.MARKETING -> MarketingScreen(
                            broadcasts = broadcasts,
                            promoCodes = promoCodes,
                            onSendBroadcast = { title, body, audience, priority ->
                                viewModel.sendBroadcast(title, body, audience, priority)
                            },
                            onOpenAddPromo = { viewModel.setAddPromoDialogVisible(true) },
                            onTogglePromo = { viewModel.togglePromoStatus(it) }
                        )

                        AdminTab.REPORTS -> ReportsScreen(
                            metrics = metrics,
                            auditLogs = auditLogs,
                            onExportCSV = {
                                scope.launch {
                                    snackbarHostState.showSnackbar("Monthly Revenue Report CSV generated & saved to Downloads!")
                                }
                            },
                            onOpenExportDialog = { viewModel.setExportDialogVisible(true) }
                        )

                        AdminTab.SETTINGS -> SettingsScreen(
                            user = currentUser,
                            isDarkMode = isDarkMode,
                            onToggleDarkMode = { viewModel.toggleDarkMode() },
                            onLogout = { viewModel.logout() }
                        )
                    }
                }
            }

            // Dialogs
            selectedOrderForDispute?.let { order ->
                DisputeResolutionDialog(
                    order = order,
                    onDismiss = { viewModel.closeDisputeDialog() },
                    onIssueRefund = { amount -> viewModel.issueRefund(order.id, amount) },
                    onDismissDispute = { note -> viewModel.dismissDispute(order.id, note) }
                )
            }

            selectedPartnerForCommission?.let { partner ->
                CommissionEditDialog(
                    partner = partner,
                    onDismiss = { viewModel.closeCommissionDialog() },
                    onUpdateCommission = { newRate -> viewModel.updateCommissionRate(partner.id, newRate) }
                )
            }

            if (showAddPartnerDialog) {
                AddPartnerDialog(
                    onDismiss = { viewModel.setAddPartnerDialogVisible(false) },
                    onAddPartner = { name, cat, owner, phone, loc, fssai, comm ->
                        viewModel.addNewPartner(name, cat, owner, phone, loc, fssai, comm)
                    }
                )
            }

            if (showAddPromoDialog) {
                AddPromoDialog(
                    onDismiss = { viewModel.setAddPromoDialogVisible(false) },
                    onAddPromo = { code, desc, pct, maxD, minO, exp ->
                        viewModel.addPromoCode(code, desc, pct, maxD, minO, exp)
                    }
                )
            }

            if (showBroadcastDialog) {
                CreateBroadcastDialog(
                    onDismiss = { viewModel.setBroadcastDialogVisible(false) },
                    onSendBroadcast = { title, body, aud, prio ->
                        viewModel.sendBroadcast(title, body, aud, prio)
                    }
                )
            }

            if (showExportDialog) {
                ExportReportDialog(
                    onDismiss = { viewModel.setExportDialogVisible(false) },
                    onExportConfirmed = { reportType ->
                        viewModel.setExportDialogVisible(false)
                        scope.launch {
                            snackbarHostState.showSnackbar("Downloaded: $reportType successfully!")
                        }
                    }
                )
            }
        }
    }
}
