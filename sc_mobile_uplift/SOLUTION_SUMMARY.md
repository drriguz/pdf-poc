# Native PDF Rendering for Mobile WebView

## Problem

The structured deposit product page displays termsheet PDFs using **react-pdf** (pdfjs-dist v5.4.296). This approach has critical issues on mobile:

- **react-pdf loads a Web Worker** (`.mjs` ES module from CDN) which fails in older mobile WebView browser kernels
- **No fallback exists** — if the worker fails to load, users see only an error message
- **Large bundle** — react-pdf + pdfjs-dist adds ~492KB to the page, loaded eagerly even on devices where it will fail
- The Android app already passes `?channel=android` to the WebView, but no channel-specific behavior exists

## Solution

Introduce a **dual-renderer architecture**: use Android's native `PdfRenderer` API on mobile, and keep react-pdf for web browsers.

### Architecture

```
┌─────────────────────────────────────────────────────────┐
│  TermsheetViewer (smart wrapper)                        │
│                                                         │
│  isAndroidChannel()?                                    │
│    ├─ YES → NativePdfViewer → window.scmobile.pdfViewer │
│    │         ↓                                         │
│    │    PdfBridge (Kotlin @JavascriptInterface)         │
│    │         ↓                                         │
│    │    PdfViewerActivity (Android PdfRenderer)         │
│    │                                                   │
│    └─ NO  → WebPdfViewer (lazy-loaded react-pdf)       │
└─────────────────────────────────────────────────────────┘
```

### Key Design Decisions

| Decision | Rationale |
|---|---|
| **Channel query param** (`?channel=android`) over UA sniffing | WebView user-agents can be customized/spoofed; the app controls its own URL params |
| **`React.lazy()` dynamic import** for react-pdf | On Android, the react-pdf chunk is never fetched — avoids loading 492KB of unusable code |
| **Android `PdfRenderer` API** over third-party libraries | Built into the framework (API 21+, our minSdk is 24), zero additional dependencies |
| **PDF download in bridge, not activity** | Keeps the activity focused on rendering; enables caching by URL hash |
| **`window.scmobile` namespace** | Convention-based bridge name; extensible for future native features beyond PDF |

## Changes

### Android App (`sc_mobile_uplift`)

| File | Change |
|---|---|
| `ui/bridge/PdfBridge.kt` | **New** — `@JavascriptInterface` class exposing `pdfViewer(url)`. Downloads PDF to cache, launches `PdfViewerActivity` |
| `ui/pdfviewer/PdfViewerActivity.kt` | **New** — Compose-based activity using `PdfRenderer`. Renders pages as bitmaps with page navigation |
| `ui/webview/StructuredDepositScreen.kt` | **Modified** — Added `addJavascriptInterface(PdfBridge(ctx), "scmobile")` to WebView setup |
| `AndroidManifest.xml` | **Modified** — Registered `PdfViewerActivity` |

### Frontend (`cnsc_reac18_fix`)

| File | Change |
|---|---|
| `src/utils/channel.js` | **New** — `isAndroidChannel()` reads `channel` query param from URL |
| `src/components/NativePdfViewer.js` | **New** — Calls `window.scmobile.pdfViewer(url)` via the Android bridge |
| `src/components/WebPdfViewer.js` | **New** — Extracted react-pdf viewer (moved from old `TermsheetViewer.js`) |
| `src/TermsheetViewer.js` | **Rewritten** — Smart wrapper: renders `NativePdfViewer` on Android, `lazy(WebPdfViewer)` on web |

## Data Flow

### Android (native PDF)

```
WebView loads ?channel=android
  → TermsheetViewer detects Android channel
    → Renders NativePdfViewer with "Open PDF" button
      → User taps button
        → window.scmobile.pdfViewer(url)
          → PdfBridge downloads PDF to app cache
            → Launches PdfViewerActivity
              → PdfRenderer opens cached file
                → Renders page bitmaps with zoom/scroll
```

### Web (react-pdf, unchanged)

```
Browser loads page (no channel param)
  → TermsheetViewer detects web channel
    → lazy() imports WebPdfViewer chunk
      → react-pdf loads pdfjs worker from CDN
        → Renders PDF pages with text selection & annotations
```

## Build Verification

- **Android**: `./gradlew assembleDebug` — BUILD SUCCESSFUL
- **Frontend**: `npx react-scripts build` — BUILD SUCCESSFUL
  - react-pdf isolated in separate chunk (`304.chunk.js`, 492KB)
  - Main bundle only 1.7KB (channel detection + NativePdfViewer)
  - On Android WebView, the 492KB chunk is never fetched
