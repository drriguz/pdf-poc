/**
 * Channel detection utilities.
 *
 * The native Android app appends ?channel=android to the WebView URL.
 * We use this (not UA sniffing) because the app controls its own URL params,
 * while user-agents can be customized or spoofed.
 */

/**
 * Read a query parameter from the current URL.
 */
function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/**
 * Returns true if running inside the Android native WebView.
 */
export function isAndroidChannel() {
  return getQueryParam('channel') === 'android';
}

/**
 * Returns true if the native PDF bridge is available.
 * On Android, the bridge is injected as window.scmobile.
 */
export function isNativePdfBridgeAvailable() {
  return isAndroidChannel() && typeof window.scmobile !== 'undefined';
}
