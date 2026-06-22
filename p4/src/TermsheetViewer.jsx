import React, { lazy, Suspense, Component } from 'react';
import { isNativePdfBridgeAvailable } from './utils/channel';
import NativePdfViewer from './components/NativePdfViewer';

// Lazy-load the web viewer so its ~1MB pdfjs chunk is never fetched on Android
const WebPdfViewer = lazy(() => import('./components/WebPdfViewer'));

/**
 * Catches chunk loading failures (e.g. old browser can't parse modern JS).
 */
class ChunkErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('[ChunkErrorBoundary] Chunk failed to load:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Smart wrapper — routes to the correct renderer based on environment.
 *
 * Decision tree:
 *   1. Android channel + bridge available?
 *      → NativePdfViewer (calls window.scmobile.pdfViewer)
 *      → The 1MB pdfjs chunk is never downloaded
 *
 *   2. Otherwise (web browser)
 *      → Try loading WebPdfViewer chunk
 *        → Success: pdfjs-first, download link fallback
 *        → Failure (old browser): download link directly
 */
function TermsheetViewer({ pdfUrl }) {
  if (isNativePdfBridgeAvailable()) {
    return (
      <div className="termsheet-viewer">
        <div className="render-mode-indicator render-mode-native">
          Rendering: Native (Android PdfRenderer)
        </div>
        <div className="pdf-container">
          <NativePdfViewer pdfUrl={pdfUrl} />
        </div>
      </div>
    );
  }

  return (
    <div className="termsheet-viewer">
      <ChunkErrorBoundary fallback={<DownloadFallback pdfUrl={pdfUrl} />}>
        <div className="render-mode-indicator">
          Rendering: PDF.js (web)
        </div>
        <Suspense fallback={
          <div className="pdf-container">
            <div className="pdf-loading">Loading PDF viewer...</div>
          </div>
        }>
          <WebPdfViewer pdfUrl={pdfUrl} />
        </Suspense>
      </ChunkErrorBoundary>
    </div>
  );
}

/**
 * Fallback when the WebPdfViewer chunk can't load (old browser).
 * Shows a simple download link.
 */
function DownloadFallback({ pdfUrl }) {
  return (
    <>
      <div className="render-mode-indicator render-mode-fallback">
        Rendering: Download only (old browser)
      </div>
      <div className="pdf-container">
        <div className="download-fallback">
          <div className="download-icon">📄</div>
          <p className="download-label">
            PDF preview is not available on this browser.
          </p>
          <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-download">
            Download PDF
          </a>
        </div>
      </div>
    </>
  );
}

export default TermsheetViewer;
