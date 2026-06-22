package com.example.myapplication.ui.bridge

import android.content.Context
import android.content.Intent
import android.util.Log
import android.webkit.JavascriptInterface
import com.example.myapplication.ui.pdfviewer.PdfViewerActivity
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL

/**
 * JavaScript bridge exposed to the WebView as `window.scmobile`.
 *
 * The web app calls `window.scmobile.pdfViewer(url)` to open a PDF
 * in the native Android viewer instead of using the in-browser renderer.
 */
class PdfBridge(private val context: Context) {

    companion object {
        private const val TAG = "PdfBridge"
        private const val JS_INTERFACE_NAME = "scmobile"
    }

    /**
     * Called from JavaScript: window.scmobile.pdfViewer(url)
     *
     * Downloads the PDF to cache, then launches PdfViewerActivity.
     */
    @JavascriptInterface
    fun pdfViewer(url: String) {
        Log.d(TAG, "pdfViewer called with url: $url")
        try {
            val cachedFile = downloadToCache(url)
            val intent = Intent(context, PdfViewerActivity::class.java).apply {
                putExtra(PdfViewerActivity.EXTRA_FILE_PATH, cachedFile.absolutePath)
                putExtra(PdfViewerActivity.EXTRA_TITLE, extractTitle(url))
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
        } catch (e: Exception) {
            Log.e(TAG, "Failed to open PDF viewer", e)
        }
    }

    /**
     * Downloads a PDF from the given URL to the app's cache directory.
     * Returns the cached file. Skips download if already cached.
     */
    private fun downloadToCache(url: String): File {
        val cacheDir = File(context.cacheDir, "pdf_cache")
        if (!cacheDir.exists()) cacheDir.mkdirs()

        val fileName = url.hashCode().toString() + ".pdf"
        val cachedFile = File(cacheDir, fileName)

        if (cachedFile.exists()) {
            Log.d(TAG, "Using cached PDF: ${cachedFile.absolutePath}")
            return cachedFile
        }

        Log.d(TAG, "Downloading PDF from: $url")
        val connection = URL(url).openConnection() as HttpURLConnection
        try {
            connection.connectTimeout = 15_000
            connection.readTimeout = 30_000
            connection.connect()

            if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                throw RuntimeException("HTTP ${connection.responseCode}")
            }

            connection.inputStream.use { input ->
                FileOutputStream(cachedFile).use { output ->
                    input.copyTo(output)
                }
            }
            Log.d(TAG, "PDF downloaded to: ${cachedFile.absolutePath}")
        } finally {
            connection.disconnect()
        }

        return cachedFile
    }

    private fun extractTitle(url: String): String {
        return url.substringAfterLast('/').substringBeforeLast('.').replace('-', ' ')
    }
}
