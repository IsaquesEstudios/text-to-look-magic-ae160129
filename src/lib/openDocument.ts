import { Capacitor } from "@capacitor/core";
import { Browser } from "@capacitor/browser";

/**
 * Opens a document (e.g. contract PDF) outside the app's WebView.
 * Native: system browser sheet (Safari View Controller / Chrome Custom Tabs),
 * which renders PDFs reliably on iPhone and Android.
 * Web: new tab, falling back to same-tab navigation if popups are blocked.
 */
export async function openDocument(url: string) {
  if (!url) return;
  if (Capacitor.isNativePlatform()) {
    await Browser.open({ url, presentationStyle: "fullscreen" });
    return;
  }
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) window.location.href = url;
}

/** Phones and native app: open externally instead of an embedded viewer. */
export function shouldOpenExternally() {
  return Capacitor.isNativePlatform() || window.matchMedia("(max-width: 767px)").matches
    || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}
