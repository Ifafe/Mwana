export type CookieConsentValue = "accepted" | "rejected" | null;

export const COOKIE_CONSENT_KEY = "mwana_cookie_consent";
export const COOKIE_CONSENT_EVENT = "mwana-cookie-consent-change";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

function readDocumentCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  try {
    const prefix = `${name}=`;
    const parts = document.cookie.split(";");
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        return decodeURIComponent(trimmed.slice(prefix.length));
      }
    }
  } catch {
    // Ignore cookie read errors
  }
  return null;
}

function writeDocumentCookie(name: string, value: string) {
  if (typeof document === "undefined") return;
  try {
    const secure =
      typeof window !== "undefined" && window.location.protocol === "https:"
        ? "; Secure"
        : "";
    document.cookie = `${name}=${encodeURIComponent(
      value
    )}; max-age=${ONE_YEAR_SECONDS}; path=/; SameSite=Lax${secure}`;
  } catch {
    // Ignore cookie write errors
  }
}

export function getCookieConsent(): CookieConsentValue {
  if (typeof window === "undefined") return null;

  const cookieVal = readDocumentCookie(COOKIE_CONSENT_KEY);
  if (cookieVal === "accepted" || cookieVal === "rejected") {
    return cookieVal;
  }

  try {
    const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (stored === "accepted" || stored === "rejected") {
      writeDocumentCookie(COOKIE_CONSENT_KEY, stored);
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted mobile browsers
  }

  try {
    const sessionStored = window.sessionStorage.getItem(COOKIE_CONSENT_KEY);
    if (sessionStored === "accepted" || sessionStored === "rejected") {
      return sessionStored;
    }
  } catch {
    // Ignore sessionStorage errors
  }

  return null;
}

export function setCookieConsent(value: Exclude<CookieConsentValue, null>) {
  if (typeof window === "undefined") return;

  writeDocumentCookie(COOKIE_CONSENT_KEY, value);

  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Ignore storage access errors
  }

  try {
    window.sessionStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Ignore sessionStorage errors
  }

  window.dispatchEvent(
    new CustomEvent<CookieConsentValue>(COOKIE_CONSENT_EVENT, { detail: value })
  );
}
