import React, { useState, useEffect, useCallback, useRef } from 'react';

var API_URL = process.env.REACT_APP_PDF_API_URL || 'http://localhost:8080/api/pdf/convert';

function TermsheetViewer({ pdfUrl }) {
  var ref = useRef(null);
  var refState = useRef({ cancelled: false });

  var _s1 = useState(null);
  var pages = _s1[0];
  var setPages = _s1[1];

  var _s2 = useState(0);
  var totalPages = _s2[0];
  var setTotalPages = _s2[1];

  var _s3 = useState(1);
  var currentPage = _s3[0];
  var setCurrentPage = _s3[1];

  var _s4 = useState(true);
  var loading = _s4[0];
  var setLoading = _s4[1];

  var _s5 = useState(null);
  var error = _s5[0];
  var setError = _s5[1];

  var _s6 = useState(0);
  var loadedPageStart = _s6[0];
  var setLoadedPageStart = _s6[1];

  var _s7 = useState(0);
  var loadedPageEnd = _s7[0];
  var setLoadedPageEnd = _s7[1];

  var PAGE_SIZE = 10;

  var fetchPages = useCallback(function(pageStart) {
    if (!pdfUrl) return;

    setLoading(true);
    setError(null);

    var body = JSON.stringify({
      url: pdfUrl,
      page: pageStart,
      pageSize: PAGE_SIZE,
      dpi: 150
    });

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body
    })
      .then(function(res) {
        if (!res.ok) throw new Error('Server returned ' + res.status);
        return res.json();
      })
      .then(function(data) {
        if (refState.current.cancelled) return;

        setPages(data.pages);
        setTotalPages(data.totalPages);
        setLoadedPageStart(data.page);
        setLoadedPageEnd(data.page + data.pages.length - 1);
        setLoading(false);
      })
      .catch(function(err) {
        if (refState.current.cancelled) return;
        console.error('Failed to load PDF pages:', err);
        setError('Failed to load the termsheet. Please try again later.');
        setLoading(false);
      });
  }, [pdfUrl]);

  useEffect(function() {
    refState.current.cancelled = false;
    setCurrentPage(1);
    fetchPages(1);

    return function() {
      refState.current.cancelled = true;
    };
  }, [pdfUrl, fetchPages]);

  var goToPage = useCallback(function(targetPage) {
    if (targetPage < 1 || targetPage > totalPages) return;
    setCurrentPage(targetPage);

    // If the target page is outside the loaded range, fetch the new batch
    if (targetPage < loadedPageStart || targetPage > loadedPageEnd) {
      var newStart = Math.floor((targetPage - 1) / PAGE_SIZE) * PAGE_SIZE + 1;
      fetchPages(newStart);
    }
  }, [totalPages, loadedPageStart, loadedPageEnd, fetchPages]);

  var pageData = null;
  if (pages && pages.length > 0) {
    for (var i = 0; i < pages.length; i++) {
      if (pages[i].pageNumber === currentPage) {
        pageData = pages[i];
        break;
      }
    }
  }

  return (
    <div className="termsheet-viewer">
      <div className="pdf-controls">
        <button
          className="btn-page"
          disabled={currentPage <= 1 || loading}
          onClick={function() { goToPage(currentPage - 1); }}
        >
          Previous
        </button>
        <span className="page-info">
          Page {currentPage} of {totalPages || '...'}
        </span>
        <button
          className="btn-page"
          disabled={!totalPages || currentPage >= totalPages || loading}
          onClick={function() { goToPage(currentPage + 1); }}
        >
          Next
        </button>
      </div>
      <div className="pdf-container" ref={ref}>
        {error ? (
          <div className="pdf-error">{error}</div>
        ) : loading ? (
          <div className="pdf-loading">Loading termsheet...</div>
        ) : pageData ? (
          <PageImage page={pageData} />
        ) : (
          <div className="pdf-loading">No page data</div>
        )}
      </div>
    </div>
  );
}

function PageImage({ page }) {
  var ref = useRef(null);
  var _s = useState(null);
  var containerWidth = _s[0];
  var setContainerWidth = _s[1];

  var updateWidth = useCallback(function() {
    if (ref.current) {
      setContainerWidth(ref.current.offsetWidth - 20);
    }
  }, []);

  useEffect(function() {
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return function() { window.removeEventListener('resize', updateWidth); };
  }, [updateWidth]);

  // Calculate the display width: fit container but cap at 800, maintain aspect ratio
  var displayWidth = containerWidth ? Math.min(containerWidth, 800) : 600;
  var scaleFactor = page.width > 0 ? displayWidth / page.width : 1;
  var displayHeight = Math.round(page.height * scaleFactor);

  return (
    <div ref={ref} className="page-image-wrapper">
      <picture>
        <source srcSet={'data:image/webp;base64,' + page.webp} type="image/webp" />
        <img
          src={'data:image/png;base64,' + page.png}
          alt={'Page ' + page.pageNumber}
          width={displayWidth}
          height={displayHeight}
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      </picture>
    </div>
  );
}

export default TermsheetViewer;
