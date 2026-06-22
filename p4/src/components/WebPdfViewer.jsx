import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure pdfjs worker — legacy build from node_modules (better old-browser compat)
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/legacy/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

/**
 * Web PDF viewer — tries pdfjs, falls back to download link.
 *
 * No backend API required. If pdfjs fails (e.g. old WebView can't load
 * the .mjs worker), users can still download the PDF directly.
 */
function WebPdfViewer({ pdfUrl }) {
  const containerRef = useRef(null);
  const [mode, setMode] = useState('pdfjs'); // 'pdfjs' | 'download'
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
    console.warn('[WebPdfViewer] pdfjs failed, falling back to download:', err);
    setMode('download');
    setError(null);
  };

  useEffect(() => {
    setMode('pdfjs');
    setNumPages(null);
    setPageNumber(1);
    setError(null);
  }, [pdfUrl]);

  if (mode === 'download') {
    return (
      <div className="pdf-container">
        <div className="download-fallback">
          <div className="download-icon">📄</div>
          <p className="download-label">
            PDF preview is not available on this device.
          </p>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-download"
          >
            Download PDF
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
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
        <Document
          file={pdfUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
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
      </div>

      {error && <div className="pdf-error">{error}</div>}
    </>
  );
}

export default WebPdfViewer;
