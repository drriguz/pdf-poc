package com.example.myapplication.ui.home

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.myapplication.ui.theme.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HomePage(
    onStructuredDepositClick: () -> Unit = {}
) {
    Scaffold(
        topBar = { HomeTopBar() },
        bottomBar = { HomeBottomBar() },
        containerColor = ScLightBg,
    ) { innerPadding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp),
        ) {
            item { AccountCard() }
            item {
                SectionHeader("Quick Actions")
                Spacer(Modifier.height(12.dp))
                QuickActionsRow()
            }
            item {
                SectionHeader("Explore Products")
                Spacer(Modifier.height(12.dp))
                ProductGrid(onStructuredDepositClick)
            }
            item { PromoBanner(onStructuredDepositClick) }
            item { Spacer(Modifier.height(8.dp)) }
        }
    }
}

// ─── Top Bar ────────────────────────────────────────────────────────

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun HomeTopBar() {
    TopAppBar(
        title = {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(32.dp)
                        .clip(CircleShape)
                        .background(Color.White.copy(alpha = 0.2f)),
                    contentAlignment = Alignment.Center,
                ) {
                    Icon(Icons.Filled.Person, contentDescription = null, tint = Color.White, modifier = Modifier.size(20.dp))
                }
                Spacer(Modifier.width(10.dp))
                Column {
                    Text("Good Morning", fontSize = 12.sp, color = Color.White.copy(alpha = 0.8f))
                    Text("John Doe", fontSize = 15.sp, fontWeight = FontWeight.SemiBold, color = Color.White)
                }
            }
        },
        actions = {
            IconButton(onClick = {}) {
                Icon(Icons.Outlined.Notifications, contentDescription = "Notifications", tint = Color.White)
            }
            IconButton(onClick = {}) {
                Icon(Icons.Outlined.Headset, contentDescription = "Support", tint = Color.White)
            }
        },
        colors = TopAppBarDefaults.topAppBarColors(containerColor = ScBlue),
    )
}

// ─── Bottom Bar ─────────────────────────────────────────────────────

@Composable
private fun HomeBottomBar() {
    NavigationBar(containerColor = Color.White) {
        NavigationBarItem(selected = true, onClick = {},
            icon = { Icon(Icons.Filled.Home, contentDescription = null) }, label = { Text("Home") })
        NavigationBarItem(selected = false, onClick = {},
            icon = { Icon(Icons.Outlined.AccountBalanceWallet, contentDescription = null) }, label = { Text("Accounts") })
        NavigationBarItem(selected = false, onClick = {},
            icon = { Icon(Icons.Outlined.SwapHoriz, contentDescription = null) }, label = { Text("Transfers") })
        NavigationBarItem(selected = false, onClick = {},
            icon = { Icon(Icons.Outlined.GridView, contentDescription = null) }, label = { Text("Services") })
        NavigationBarItem(selected = false, onClick = {},
            icon = { Icon(Icons.Outlined.MoreHoriz, contentDescription = null) }, label = { Text("More") })
    }
}

// ─── Account Card ───────────────────────────────────────────────────

@Composable
private fun AccountCard() {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = Color.Transparent),
        elevation = CardDefaults.cardElevation(defaultElevation = 0.dp),
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.linearGradient(listOf(ScDarkBlue, ScBlue)),
                    shape = RoundedCornerShape(16.dp),
                )
                .padding(20.dp),
        ) {
            Column {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text("Savings Account", color = Color.White.copy(alpha = 0.7f), fontSize = 13.sp)
                    Surface(
                        shape = RoundedCornerShape(4.dp),
                        color = Color.White.copy(alpha = 0.2f),
                    ) {
                        Text(
                            "•••• 4821",
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp),
                            color = Color.White, fontSize = 12.sp,
                        )
                    }
                }
                Spacer(Modifier.height(12.dp))
                Text("Available Balance", color = Color.White.copy(alpha = 0.6f), fontSize = 12.sp)
                Spacer(Modifier.height(4.dp))
                Text(
                    "HKD 128,650.00",
                    color = Color.White, fontSize = 28.sp, fontWeight = FontWeight.Bold,
                    maxLines = 1, overflow = TextOverflow.Ellipsis,
                )
                Spacer(Modifier.height(16.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    AccountAction(Icons.Filled.ArrowUpward, "Pay")
                    AccountAction(Icons.Filled.ArrowDownward, "Receive")
                    AccountAction(Icons.Filled.SwapHoriz, "Transfer")
                }
            }
        }
    }
}

@Composable
private fun AccountAction(icon: ImageVector, label: String) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Box(
            modifier = Modifier
                .size(36.dp)
                .background(Color.White.copy(alpha = 0.2f), CircleShape),
            contentAlignment = Alignment.Center,
        ) {
            Icon(icon, contentDescription = label, tint = Color.White, modifier = Modifier.size(18.dp))
        }
        Spacer(Modifier.height(4.dp))
        Text(label, color = Color.White.copy(alpha = 0.7f), fontSize = 11.sp)
    }
}

// ─── Quick Actions ──────────────────────────────────────────────────

@Composable
private fun QuickActionsRow() {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceAround,
    ) {
        QuickAction(Icons.Outlined.QrCodeScanner, "Scan &\nPay")
        QuickAction(Icons.Outlined.PhoneAndroid, "Mobile\nTop-up")
        QuickAction(Icons.Outlined.Receipt, "Pay\nBills")
        QuickAction(Icons.Outlined.History, "History")
    }
}

@Composable
private fun QuickAction(icon: ImageVector, label: String) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Card(
            shape = RoundedCornerShape(12.dp),
            colors = CardDefaults.cardColors(containerColor = Color.White),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
        ) {
            Box(
                modifier = Modifier.padding(14.dp),
                contentAlignment = Alignment.Center,
            ) {
                Icon(icon, contentDescription = label, tint = ScBlue, modifier = Modifier.size(24.dp))
            }
        }
        Spacer(Modifier.height(6.dp))
        Text(label, fontSize = 11.sp, textAlign = TextAlign.Center, lineHeight = 13.sp)
    }
}

// ─── Product Grid ───────────────────────────────────────────────────

@Composable
private fun ProductGrid(onStructuredDepositClick: () -> Unit) {
    data class Product(val icon: ImageVector, val label: String, val color: Color, val onClick: (() -> Unit)? = null)

    val products = listOf(
        Product(Icons.Filled.AccountBalance, "Structured\nDeposit", ScBlue, onStructuredDepositClick),
        Product(Icons.Filled.Savings, "Fixed\nDeposit", ProductTeal),
        Product(Icons.Filled.TrendingUp, "Investments", ProductIndigo),
        Product(Icons.Filled.Security, "Insurance", ProductOrange),
        Product(Icons.Filled.CreditCard, "Credit\nCards", ProductPurple),
        Product(Icons.Filled.HomeWork, "Mortgage", ProductDeepOrange),
    )

    Column {
        for (row in products.chunked(3)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                for (product in row) {
                    ProductItem(
                        icon = product.icon,
                        label = product.label,
                        color = product.color,
                        onClick = product.onClick,
                        modifier = Modifier.weight(1f),
                    )
                }
                // Fill remaining space if row has < 3 items
                repeat(3 - row.size) { Spacer(Modifier.weight(1f)) }
            }
            Spacer(Modifier.height(12.dp))
        }
    }
}

@Composable
private fun ProductItem(
    icon: ImageVector,
    label: String,
    color: Color,
    onClick: (() -> Unit)?,
    modifier: Modifier = Modifier,
) {
    Card(
        modifier = modifier.then(
            if (onClick != null) Modifier.clickable(onClick = onClick) else Modifier
        ),
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 14.dp, horizontal = 8.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Box(
                modifier = Modifier
                    .size(44.dp)
                    .background(color.copy(alpha = 0.1f), CircleShape),
                contentAlignment = Alignment.Center,
            ) {
                Icon(icon, contentDescription = label, tint = color, modifier = Modifier.size(22.dp))
            }
            Spacer(Modifier.height(8.dp))
            Text(
                label,
                textAlign = TextAlign.Center,
                fontSize = 11.sp,
                fontWeight = FontWeight.Medium,
                lineHeight = 13.sp,
            )
        }
    }
}

// ─── Promo Banner ───────────────────────────────────────────────────

@Composable
private fun PromoBanner(onClick: () -> Unit) {
    Card(
        shape = RoundedCornerShape(14.dp),
        colors = CardDefaults.cardColors(containerColor = Color.Transparent),
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.horizontalGradient(listOf(PromoGradientStart, PromoGradientEnd)),
                    shape = RoundedCornerShape(14.dp),
                )
                .padding(18.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Column(modifier = Modifier.weight(1f)) {
                    Surface(
                        shape = RoundedCornerShape(4.dp),
                        color = BadgeAmber,
                    ) {
                        Text(
                            "NEW",
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp),
                            fontSize = 10.sp, fontWeight = FontWeight.Bold,
                        )
                    }
                    Spacer(Modifier.height(8.dp))
                    Text("Earn up to 4.5% p.a.", color = Color.White, fontSize = 16.sp, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(4.dp))
                    Text(
                        "with our Structured Deposit plan.\nLimited time offer.",
                        color = Color.White.copy(alpha = 0.7f), fontSize = 12.sp,
                    )
                    Spacer(Modifier.height(10.dp))
                    Button(
                        onClick = onClick,
                        shape = RoundedCornerShape(6.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color.White, contentColor = ScBlue),
                        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 0.dp),
                        modifier = Modifier.height(32.dp),
                    ) {
                        Text("Learn More", fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                    }
                }
                Spacer(Modifier.width(12.dp))
                Icon(
                    Icons.Filled.AccountBalance,
                    contentDescription = null,
                    tint = Color.White.copy(alpha = 0.25f),
                    modifier = Modifier.size(64.dp),
                )
            }
        }
    }
}

// ─── Helpers ────────────────────────────────────────────────────────

@Composable
private fun SectionHeader(title: String) {
    Text(title, fontSize = 16.sp, fontWeight = FontWeight.SemiBold, color = ScOnSurface)
}

// ─── Preview ────────────────────────────────────────────────────────

@Preview(showBackground = true, showSystemUi = true)
@Composable
private fun HomePagePreview() {
    ScMobileTheme { HomePage() }
}
