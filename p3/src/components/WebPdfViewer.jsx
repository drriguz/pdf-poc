import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure pdfjs worker — legacy build from node_modules (better old-browser compat)
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/legacy/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

const API_URL = import.meta.env.VITE_PDF_API_URL || 'http://localhost:8080/api/pdf/convert';

/**
 * Web PDF viewer — tries pdfjs first, falls back to server-rendered images.
 *
 * This is the same as P2's TermsheetViewer, extracted into its own component.
 */
function WebPdfViewer({ pdfUrl }) {
  const containerRef = useRef(null);
  const [mode, setMode] = useState('pdfjs'); // 'pdfjs' | 'image'
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [error, setError] = useState(null);
  const [pageWidth, setPageWidth] = useState(600);

  const updateWidth = useCallback(() => {
    if (containerRef.current) {
      const w = containerRef.current.offsetWidth - 20;
      setPageWidth(Math.min(w, 800));
    }
  }, []);

  useEffect(() => {
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [updateWidth]);

  const onDocumentLoadSuccess = ({ numPages: total }) => {
    setNumPages(total);
    setPageNumber(1);
    setError(null);
  };

  const onDocumentLoadError = (err) => {
    console.warn('[WebPdfViewer] pdfjs failed, falling back to image mode:', err);
    setMode('image');
    setError(null);
  };

  useEffect(() => {
    setMode('pdfjs');
    setNumPages(null);
    setPageNumber(1);
    setError(null);
  }, [pdfUrl]);

  return (
    <div className="web-pdf-viewer">
      <div className="render-mode-indicator">
        Rendering: {mode === 'pdfjs' ? 'PDF.js (native)' : 'Image (fallback)'}
      </div>

      <div className="pdf-controls">
        <button
          className="btn-page"
          disabled={pageNumber <= 1}
          onClick={() => setPageNumber(pageNumber - 1)}
        >
          Previous
        </button>
        <span className="page-info">
          Page {pageNumber} of {numPages || '...'}
        </span>
        <button
          className="btn-page"
          disabled={!numPages || pageNumber >= numPages}
          onClick={() => setPageNumber(pageNumber + 1)}
        >
          Next
        </button>
      </div>

      <div className="pdf-container" ref={containerRef}>
        {mode === 'pdfjs' ? (
          <PdfjsRenderer
            pdfUrl={pdfUrl}
            pageNumber={pageNumber}
            pageWidth={pageWidth}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
          />
        ) : (
          <ImageFallbackRenderer
            pdfUrl={pdfUrl}
            pageNumber={pageNumber}
            onTotalPages={(total) => {
              setNumPages(total);
              setPageNumber((prev) => Math.min(prev, total));
            }}
            onError={setError}
          />
        )}
      </div>

      {error && <div className="pdf-error">{error}</div>}
    </div>
  );
}

function PdfjsRenderer({ pdfUrl, pageNumber, pageWidth, onLoadSuccess, onLoadError }) {
  return (
    <Document
      file={pdfUrl}
      onLoadSuccess={onLoadSuccess}
      onLoadError={onLoadError}
      loading={<div className="pdf-loading">Loading termsheet...</div>}
      error={<div className="pdf-error">Failed to load PDF</div>}
    >
      <Page
        pageNumber={pageNumber}
        width={pageWidth}
        loading={<div className="pdf-loading">Loading page...</div>}
        error={<div className="pdf-error">Failed to render page</div>}
      />
    </Document>
  );
}

function ImageFallbackRenderer({ pdfUrl, pageNumber, onTotalPages, onError }) {
  const [pages, setPages] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadedRange, setLoadedRange] = useState({ start: 0, end: 0 });
  const cancelledRef = useRef(false);

  const PAGE_SIZE = 10;

  const fetchPages = useCallback((pageStart) => {
    setLoading(true);

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: pdfUrl, page: pageStart, pageSize: PAGE_SIZE, dpi: 150 }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Server returned ' + res.status);
        return res.json();
      })
      .then((data) => {
        if (cancelledRef.current) return;
        setPages(data.pages);
        setTotalPages(data.totalPages);
        setLoadedRange({ start: data.page, end: data.page + data.pages.length - 1 });
        setLoading(false);
        onTotalPages(data.totalPages);
      })
      .catch((err) => {
        if (cancelledRef.current) return;
        console.error('[ImageFallback] Failed to load:', err);
        onError('Failed to load termsheet images. Please try again later.');
        setLoading(false);
      });
  }, [pdfUrl, onTotalPages, onError]);

  useEffect(() => {
    cancelledRef.current = false;
    fetchPages(1);
    return () => { cancelledRef.current = true; };
  }, [pdfUrl, fetchPages]);

  useEffect(() => {
    if (totalPages === 0) return;
    if (pageNumber < loadedRange.start || pageNumber > loadedRange.end) {
      const newStart = Math.floor((pageNumber - 1) / PAGE_SIZE) * PAGE_SIZE + 1;
      fetchPages(newStart);
    }
  }, [pageNumber, totalPages, loadedRange, fetchPages]);

  const pageData = pages.find((p) => p.pageNumber === pageNumber);

  if (loading) {
    return <div className="pdf-loading">Loading termsheet images...</div>;
  }

  if (!pageData) {
    return <div className="pdf-loading">No page data available</div>;
  }

  return <PageImage page={pageData} />;
}

function PageImage({ page }) {
  const ref = useRef(null);
  const [containerWidth, setContainerWidth] = useState(null);

  const updateWidth = useCallback(() => {
    if (ref.current) {
      setContainerWidth(ref.current.offsetWidth - 20);
    }
  }, []);

  useEffect(() => {
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [updateWidth]);

  const displayWidth = containerWidth ? Math.min(containerWidth, 800) : 600;
  const scaleFactor = page.width > 0 ? displayWidth / page.width : 1;
  const displayHeight = Math.round(page.height * scaleFactor);

  return (
    <div ref={ref} className="page-image-wrapper">
      <picture>
        <source srcSet={`data:image/webp;base64,${page.webp}`} type="image/webp" />
        <img
          src={`data:image/png;base64,${page.png}`}
          alt={`Page ${page.pageNumber}`}
          width={displayWidth}
          height={displayHeight}
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      </picture>
    </div>
  );
}

export default WebPdfViewer;
