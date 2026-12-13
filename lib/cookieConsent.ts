export type CookieConsentValue = "accepted" | "rejected" | null;

export const COOKIE_CONSENT_KEY = "mwana_cookie_consent";
export const COOKIE_CONSENT_EVENT = "mwana-cookie-consent-change";

export function getCookieConsent(): CookieConsentValue {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (stored === "accepted" || stored === "rejected") return stored;
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  return null;
}

export function setCookieConsent(value: Exclude<CookieConsentValue, null>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  window.dispatchEvent(
    new CustomEvent<CookieConsentValue>(COOKIE_CONSENT_EVENT, { detail: value })
  );
}
