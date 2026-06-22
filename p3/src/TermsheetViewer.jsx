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
 *        → Success: pdfjs-first, image fallback
 *        → Failure (old browser): image-only fallback via API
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
      <ChunkErrorBoundary fallback={<ImageOnlyFallback pdfUrl={pdfUrl} />}>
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
 * Calls the image conversion API directly — no pdfjs needed.
 */
const API_URL = import.meta.env.VITE_PDF_API_URL || 'http://localhost:8080/api/pdf/convert';

function ImageOnlyFallback({ pdfUrl }) {
  const [page, setPage] = React.useState(null);
  const [totalPages, setTotalPages] = React.useState(0);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    setLoading(true);
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: pdfUrl, page: currentPage, pageSize: 1, dpi: 150 }),
    })
      .then(function(res) { return res.json(); })
      .then(function(data) {
        setPage(data.pages[0]);
        setTotalPages(data.totalPages);
        setLoading(false);
      })
      .catch(function(err) {
        setError('Failed to load PDF: ' + err.message);
        setLoading(false);
      });
  }, [pdfUrl, currentPage]);

  return (
    <>
      <div className="render-mode-indicator render-mode-fallback">
        Rendering: Image fallback (old browser)
      </div>
      <div className="pdf-controls">
        <button className="btn-page" disabled={currentPage <= 1 || loading}
          onClick={function() { setCurrentPage(currentPage - 1); }}>
          Previous
        </button>
        <span className="page-info">Page {currentPage} of {totalPages || '...'}</span>
        <button className="btn-page" disabled={!totalPages || currentPage >= totalPages || loading}
          onClick={function() { setCurrentPage(currentPage + 1); }}>
          Next
        </button>
      </div>
      <div className="pdf-container">
        {error ? <div className="pdf-error">{error}</div>
          : loading ? <div className="pdf-loading">Loading page...</div>
          : page ? (
            <img
              src={'data:image/png;base64,' + page.png}
              alt={'Page ' + page.pageNumber}
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          ) : null}
      </div>
    </>
  );
}

export default TermsheetViewer;
