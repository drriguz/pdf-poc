# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

A proof-of-concept demonstrating solutions for PDF rendering in a mobile WebView. Currently the PROD is using react16 + react-pdf 4.2.0, which has a high risk vulnerability(CVE-2024-4367). We need to fix the vulnerability, however, 
the problemis that: `react-pdf` v10 loads ES module Web Workers (`.mjs`) that fail on older Android WebView kernels, breaking PDF viewing for users on legacy devices.

* cnsd: Current prod stack, works on old device but contains vulnerability
* sc_mobile: Current prod SC Mobile app stack that is written in flutter, embedds CNSD(Hybrid app)
* sc_mobile_uplift: Next release of SC Mobile, switchs to native architecture and provides native PDF viewer support

## CVE-2024-4367 Fix

The "legacy build" in pdfjs 4.x/5.x requires Chrome 125+, far above old Android WebView (Chrome 69–74). There is no pdfjs version that is both CVE-fixed and old-WebView-compatible.

| pdfjs version | Worker format | Old WebView (Chrome 69-74) | CVE-2024-4367 |
|---|---|---|---|
| 2.x (react-pdf 4.x) | Classic `.js` | ✅ Works | ❌ Vulnerable |
| 4.x (react-pdf 9.x) | `.mjs` only | ❌ Fails | ✅ Fixed |
| 5.x (react-pdf 10.x) | `.mjs` only | ❌ Fails | ✅ Fixed |

## Proposals
### P1: Remove pdfjs and use image instead

### P2: Lazy load pdfjs and fallback

P2A: Fallback to WebP/PNG
P2B: Fallback to download only
P2C: Fallback to SVG
P2D: Fallback to HTML

> **⚠️ Note on HTML/SVG conversion in Java:** There is no mature, high-fidelity open-source Java library for PDF→HTML or PDF→SVG conversion. For HTML, the only decent options are commercial (iText pdfHTML, Aspose) or shelling out to non-Java tools like `pdftohtml` (poppler-utils) or `pdf2htmlEX`. For SVG, PDFBox + Apache Batik is possible but yields raster-in-SVG for complex PDFs. The recommended approach for fallback rendering is to convert PDF pages to images (WebP/PNG via PDFBox) and wrap them in a minimal HTML shell, rather than pursuing true HTML/SVG conversion.

### P3(Optional): Dual-rendering with PDF bridge