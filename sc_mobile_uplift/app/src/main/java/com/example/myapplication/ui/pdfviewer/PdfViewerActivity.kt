package com.example.myapplication.ui.pdfviewer

import android.graphics.Bitmap
import android.graphics.pdf.PdfRenderer
import android.os.Bundle
import android.os.ParcelFileDescriptor
import android.util.Log
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.unit.dp
import com.example.myapplication.ui.theme.ScBlue
import com.example.myapplication.ui.theme.ScMobileTheme
import java.io.File

/**
 * Native PDF viewer Activity using Android's PdfRenderer API.
 *
 * Launched by PdfBridge when the web app calls window.scmobile.pdfViewer(url).
 * Downloads happen in the bridge; this activity only renders a local file.
 */
class PdfViewerActivity : ComponentActivity() {

    companion object {
        const val EXTRA_FILE_PATH = "extra_file_path"
        const val EXTRA_TITLE = "extra_title"
        private const val TAG = "PdfViewerActivity"
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val filePath = intent.getStringExtra(EXTRA_FILE_PATH) ?: run {
            Log.e(TAG, "No file path provided")
            finish()
            return
        }
        val title = intent.getStringExtra(EXTRA_TITLE) ?: "PDF Document"

        setContent {
            ScMobileTheme {
                PdfViewerScreen(filePath = filePath, title = title, onBack = { finish() })
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun PdfViewerScreen(filePath: String, title: String, onBack: () -> Unit) {
    var renderer by remember { mutableStateOf<PdfRenderer?>(null) }
    var pfd by remember { mutableStateOf<ParcelFileDescriptor?>(null) }
    var pageCount by remember { mutableIntStateOf(0) }
    var currentPage by remember { mutableIntStateOf(0) }
    var pageBitmap by remember { mutableStateOf<Bitmap?>(null) }
    var error by remember { mutableStateOf<String?>(null) }

    // Open the PDF file once
    LaunchedEffect(filePath) {
        try {
            val file = File(filePath)
            if (!file.exists()) {
                error = "PDF file not found"
                return@LaunchedEffect
            }
            val descriptor = ParcelFileDescriptor.open(
                file, ParcelFileDescriptor.MODE_READ_ONLY
            )
            pfd = descriptor
            val pdfRenderer = PdfRenderer(descriptor)
            renderer = pdfRenderer
            pageCount = pdfRenderer.pageCount
            // Render first page
            if (pdfRenderer.pageCount > 0) {
                pageBitmap = renderPage(pdfRenderer, 0)
            }
        } catch (e: Exception) {
            Log.e("PdfViewerScreen", "Failed to open PDF", e)
            error = "Failed to open PDF: ${e.message}"
        }
    }

    // Clean up on dispose
    DisposableEffect(Unit) {
        onDispose {
            renderer?.close()
            pfd?.close()
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(title, maxLines = 1) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = ScBlue,
                    titleContentColor = MaterialTheme.colorScheme.onPrimary,
                    navigationIconContentColor = MaterialTheme.colorScheme.onPrimary,
                ),
            )
        },
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
        ) {
            // Page navigation controls
            if (pageCount > 0) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(MaterialTheme.colorScheme.surfaceVariant)
                        .padding(horizontal = 16.dp, vertical = 8.dp),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    TextButton(
                        onClick = {
                            if (currentPage > 0) {
                                currentPage--
                                pageBitmap = renderer?.let { renderPage(it, currentPage) }
                            }
                        },
                        enabled = currentPage > 0,
                    ) {
                        Text("Previous")
                    }
                    Text(
                        text = "Page ${currentPage + 1} of $pageCount",
                        modifier = Modifier.padding(horizontal = 16.dp),
                        style = MaterialTheme.typography.bodyMedium,
                    )
                    TextButton(
                        onClick = {
                            if (currentPage < pageCount - 1) {
                                currentPage++
                                pageBitmap = renderer?.let { renderPage(it, currentPage) }
                            }
                        },
                        enabled = currentPage < pageCount - 1,
                    ) {
                        Text("Next")
                    }
                }
            }

            // PDF content
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(MaterialTheme.colorScheme.surface)
                    .verticalScroll(rememberScrollState()),
                contentAlignment = Alignment.TopCenter,
            ) {
                when {
                    error != null -> {
                        Text(
                            text = error!!,
                            color = MaterialTheme.colorScheme.error,
                            modifier = Modifier.padding(32.dp),
                        )
                    }
                    pageBitmap != null -> {
                        Image(
                            bitmap = pageBitmap!!.asImageBitmap(),
                            contentDescription = "PDF page ${currentPage + 1}",
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(8.dp),
                            contentScale = ContentScale.FillWidth,
                        )
                    }
                    else -> {
                        CircularProgressIndicator(modifier = Modifier.padding(32.dp))
                    }
                }
            }
        }
    }
}

/**
 * Renders a single page from the PdfRenderer to a Bitmap.
 * The bitmap width matches the screen width for crisp display.
 */
private fun renderPage(renderer: PdfRenderer, pageIndex: Int): Bitmap {
    val page = renderer.openPage(pageIndex)
    // Scale to a reasonable width (2x for quality on high-DPI screens)
    val scale = 2
    val bitmap = Bitmap.createBitmap(
        page.width * scale, page.height * scale, Bitmap.Config.ARGB_8888
    )
    bitmap.eraseColor(android.graphics.Color.WHITE)
    page.render(bitmap, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
    page.close()
    return bitmap
}
