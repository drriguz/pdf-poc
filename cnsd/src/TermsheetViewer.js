import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

// react-pdf 4.2.0 uses pdfjs-dist 2.5.x — point worker to CDN
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function TermsheetViewer({ pdfUrl }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [error, setError] = useState(null);
  const [pageWidth, setPageWidth] = useState(600);
  const containerRef = useRef(null);

  const updateWidth = useCallback(() => {
    if (containerRef.current) {
      const w = containerRef.current.offsetWidth - 20; // padding
      setPageWidth(Math.min(w, 800));
    }
  }, []);

  useEffect(() => {
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [updateWidth]);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
    setError(null);
  }

  function onDocumentLoadError(err) {
    console.error('Failed to load PDF:', err);
    setError('Failed to load the termsheet PDF. Please try again later.');
  }

  return (
    <div className="termsheet-viewer">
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
      {error ? (
        <div className="pdf-error">{error}</div>
      ) : (
        <div className="pdf-container" ref={containerRef}>
          <Document
            file={pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={<div className="pdf-loading">Loading termsheet...</div>}
          >
            <Page
              pageNumber={pageNumber}
              width={pageWidth}
              loading={<div className="pdf-loading">Loading page...</div>}
            />
          </Document>
        </div>
      )}
    </div>
  );
}

export default TermsheetViewer;
