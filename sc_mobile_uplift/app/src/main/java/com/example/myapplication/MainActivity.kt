package com.example.myapplication

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.myapplication.ui.home.HomePage
import com.example.myapplication.ui.theme.ScMobileTheme
import com.example.myapplication.ui.webview.StructuredDepositScreen

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            ScMobileTheme {
                ScMobileApp()
            }
        }
    }
}

@Composable
fun ScMobileApp() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "home") {
        composable("home") {
            HomePage(
                onStructuredDepositClick = {
                    navController.navigate("structured-deposit")
                },
            )
        }
        composable("structured-deposit") {
            StructuredDepositScreen(
                token = "sample_token",
                onBack = { navController.popBackStack() },
            )
        }
    }
}

@Preview(showBackground = true, showSystemUi = true)
@Composable
fun AppPreview() {
    ScMobileTheme { ScMobileApp() }
}
