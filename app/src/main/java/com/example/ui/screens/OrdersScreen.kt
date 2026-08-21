package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.DisputeStatus
import com.example.data.model.Order
import com.example.data.model.OrderStatus
import com.example.ui.OrderFilterTab
import com.example.ui.components.StatusBadge
import com.example.ui.theme.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun OrdersScreen(
    orders: List<Order>,
    activeFilter: OrderFilterTab,
    onFilterChanged: (OrderFilterTab) -> Unit,
    searchQuery: String,
    onSearchChanged: (String) -> Unit,
    onOpenDisputeDialog: (Order) -> Unit,
    onQuickRefund: (String) -> Unit,
    onQuickDismiss: (String) -> Unit,
    onMarkDelivered: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text(
            text = "Order Management & Disputes",
            style = MaterialTheme.typography.titleLarge,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onBackground,
            modifier = Modifier.padding(top = 8.dp)
        )

        // Search Field
        OutlinedTextField(
            value = searchQuery,
            onValueChange = onSearchChanged,
            placeholder = { Text("Search by Order #, customer or address...") },
            leadingIcon = { Icon(Icons.Default.Search, contentDescription = "Search", tint = CrimsonPrimary) },
            trailingIcon = {
                if (searchQuery.isNotEmpty()) {
                    IconButton(onClick = { onSearchChanged("") }) {
                        Icon(Icons.Default.Clear, contentDescription = "Clear")
                    }
                }
            },
            shape = RoundedCornerShape(16.dp),
            singleLine = true,
            modifier = Modifier
                .fillMaxWidth()
                .testTag("order_search_field")
        )

        // Filter Tabs
        SingleChoiceSegmentedButtonRow(
            modifier = Modifier.fillMaxWidth()
        ) {
            SegmentedButton(
                selected = activeFilter == OrderFilterTab.ALL,
                onClick = { onFilterChanged(OrderFilterTab.ALL) },
                shape = SegmentedButtonDefaults.itemShape(index = 0, count = 4)
            ) {
                Text("All", fontSize = 11.sp, fontWeight = FontWeight.Bold)
            }
            SegmentedButton(
                selected = activeFilter == OrderFilterTab.DISPUTED,
                onClick = { onFilterChanged(OrderFilterTab.DISPUTED) },
                shape = SegmentedButtonDefaults.itemShape(index = 1, count = 4)
            ) {
                Text("Disputes", fontSize = 11.sp, fontWeight = FontWeight.Bold)
            }
            SegmentedButton(
                selected = activeFilter == OrderFilterTab.IN_TRANSIT,
                onClick = { onFilterChanged(OrderFilterTab.IN_TRANSIT) },
                shape = SegmentedButtonDefaults.itemShape(index = 2, count = 4)
            ) {
                Text("Transit", fontSize = 11.sp, fontWeight = FontWeight.Bold)
            }
            SegmentedButton(
                selected = activeFilter == OrderFilterTab.DELIVERED,
                onClick = { onFilterChanged(OrderFilterTab.DELIVERED) },
                shape = SegmentedButtonDefaults.itemShape(index = 3, count = 4)
            ) {
                Text("Delivered", fontSize = 11.sp, fontWeight = FontWeight.Bold)
            }
        }

        // Orders List
        if (orders.isEmpty()) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f),
                contentAlignment = Alignment.Center
            ) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Icon(
                        imageVector = Icons.Default.ShoppingBag,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.outline,
                        modifier = Modifier.size(48.dp)
                    )
                    Text(
                        text = "No orders found in this category",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.outline
                    )
                }
            }
        } else {
            LazyColumn(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(12.dp),
                contentPadding = PaddingValues(bottom = 24.dp)
            ) {
                items(orders, key = { it.id }) { order ->
                    OrderCardItem(
                        order = order,
                        onOpenDispute = { onOpenDisputeDialog(order) },
                        onQuickRefund = { onQuickRefund(order.id) },
                        onQuickDismiss = { onQuickDismiss(order.id) },
                        onMarkDelivered = { onMarkDelivered(order.id) }
                    )
                }
            }
        }
    }
}

@Composable
fun OrderCardItem(
    order: Order,
    onOpenDispute: () -> Unit,
    onQuickRefund: () -> Unit,
    onQuickDismiss: () -> Unit,
    onMarkDelivered: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
        elevation = CardDefaults.cardElevation(defaultElevation = 0.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // Header Row
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Order #${order.orderNumber}",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold
                )

                when (order.orderStatus) {
                    OrderStatus.DISPUTED -> StatusBadge(
                        statusText = "DISPUTED",
                        containerColor = CrimsonPrimaryContainer,
                        contentColor = CrimsonPrimary
                    )
                    OrderStatus.IN_TRANSIT -> StatusBadge(
                        statusText = "IN TRANSIT",
                        containerColor = OceanBlueContainer,
                        contentColor = OceanBlue
                    )
                    OrderStatus.PROCESSING -> StatusBadge(
                        statusText = "PROCESSING",
                        containerColor = MaterialTheme.colorScheme.surfaceVariant,
                        contentColor = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    OrderStatus.DELIVERED -> StatusBadge(
                        statusText = "DELIVERED",
                        containerColor = ForestGreenContainer,
                        contentColor = ForestGreen
                    )
                    OrderStatus.REFUNDED -> StatusBadge(
                        statusText = "REFUNDED (₹${order.refundAmount})",
                        containerColor = CrimsonPrimaryContainer,
                        contentColor = CrimsonPrimary
                    )
                    OrderStatus.CANCELLED -> StatusBadge(
                        statusText = "CANCELLED",
                        containerColor = MaterialTheme.colorScheme.errorContainer,
                        contentColor = MaterialTheme.colorScheme.error
                    )
                }
            }

            // Customer & Delivery Info
            Text(
                text = "${order.customerName} • ${order.customerPhone}",
                style = MaterialTheme.typography.bodySmall,
                fontWeight = FontWeight.SemiBold
            )
            Text(
                text = "📍 ${order.deliveryAddress}",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.outline,
                fontSize = 11.sp
            )

            // Items breakdown
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = MaterialTheme.colorScheme.surfaceVariant,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.5f))
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(12.dp),
                    verticalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    order.items.forEach { item ->
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                text = "• ${item.productName} (${item.quantity})",
                                style = MaterialTheme.typography.bodySmall,
                                maxLines = 1
                            )
                            Text(
                                text = "₹${item.unitPrice}",
                                style = MaterialTheme.typography.bodySmall,
                                fontWeight = FontWeight.SemiBold
                            )
                        }
                    }
                    HorizontalDivider(modifier = Modifier.padding(vertical = 4.dp), color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.5f))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "Total: ₹${order.totalAmount} • ${order.paymentMode}",
                            style = MaterialTheme.typography.labelSmall,
                            fontWeight = FontWeight.Bold,
                            color = CrimsonPrimary
                        )
                        Text(
                            text = "Rider: ${order.assignedRiderName}",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.outline
                        )
                    }
                }
            }

            // Dispute Action Box if Disputed
            if (order.orderStatus == OrderStatus.DISPUTED || order.disputeStatus == DisputeStatus.OPEN) {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surfaceVariant,
                    border = BorderStroke(1.dp, CrimsonPrimaryContainer)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(12.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            Icon(Icons.Default.Warning, contentDescription = null, tint = CrimsonPrimary, modifier = Modifier.size(16.dp))
                            Text(
                                text = "Dispute: ${order.disputeReason ?: "Customer reported issue"}",
                                style = MaterialTheme.typography.bodySmall,
                                color = CrimsonPrimary,
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 11.sp
                            )
                        }

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Button(
                                onClick = onQuickRefund,
                                colors = ButtonDefaults.buttonColors(containerColor = CrimsonPrimary),
                                shape = RoundedCornerShape(12.dp),
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp),
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("issue_refund_btn_${order.id}")
                            ) {
                                Text("Issue Refund", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }

                            Button(
                                onClick = onQuickDismiss,
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = CrimsonPrimaryContainer,
                                    contentColor = CrimsonOnPrimaryContainer
                                ),
                                shape = RoundedCornerShape(12.dp),
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp),
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("dismiss_dispute_btn_${order.id}")
                            ) {
                                Text("Dismiss Dispute", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            } else if (order.orderStatus == OrderStatus.IN_TRANSIT || order.orderStatus == OrderStatus.PROCESSING) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    OutlinedButton(
                        onClick = onMarkDelivered,
                        shape = RoundedCornerShape(14.dp),
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Icon(Icons.Default.Check, contentDescription = null, modifier = Modifier.size(16.dp), tint = ForestGreen)
                        Spacer(modifier = Modifier.width(6.dp))
                        Text("Mark Delivered", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = ForestGreen)
                    }
                }
            }
        }
    }
}
