import React from 'react';

/**
 * Native PDF viewer — delegates to the Android native PdfRenderer
 * via the window.scmobile bridge.
 *
 * This component is only rendered when running inside the Android WebView
 * where the bridge is injected. It shows an "Open PDF" button that calls
 * window.scmobile.pdfViewer(url), which:
 *   1. Downloads the PDF to app cache (Kotlin)
 *   2. Launches PdfViewerActivity (Android PdfRenderer)
 */
function NativePdfViewer({ pdfUrl }) {
  const handleOpenPdf = () => {
    try {
      window.scmobile.pdfViewer(pdfUrl);
    } catch (err) {
      console.error('[NativePdfViewer] Failed to call bridge:', err);
    }
  };

  return (
    <div className="native-pdf-viewer">
      <div className="native-pdf-icon">📄</div>
      <p className="native-pdf-label">
        This document will open in the native PDF viewer.
      </p>
      <button className="btn-open-native" onClick={handleOpenPdf}>
        Open PDF
      </button>
    </div>
  );
}

export default NativePdfViewer;
