import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Script from "next/script";
import {
  COOKIE_CONSENT_EVENT,
  CookieConsentValue,
  getCookieConsent,
} from "../lib/cookieConsent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const TRACKING_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "GTM-KHRZV2HL";
const IS_GTM = TRACKING_ID.startsWith("GTM-");

export function GoogleAnalytics() {
  const router = useRouter();
  const [consent, setConsent] = useState<CookieConsentValue>(null);

  useEffect(() => {
    setConsent(getCookieConsent());

    const handleConsentChange = (e: Event) => {
      const customEvent = e as CustomEvent<CookieConsentValue>;
      setConsent(customEvent.detail ?? getCookieConsent());
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
    };
  }, []);

  useEffect(() => {
    if (!TRACKING_ID || consent !== "accepted") return;

    const handleRouteChange = (url: string) => {
      if (IS_GTM) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "page_view",
          page_path: url,
        });
      } else if (typeof window.gtag === "function") {
        window.gtag("config", TRACKING_ID, {
          page_path: url,
          anonymize_ip: true,
        });
      }
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events, consent]);

  if (!TRACKING_ID || consent !== "accepted") {
    return null;
  }

  if (IS_GTM) {
    return (
      <>
        <Script id="mwana-gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${TRACKING_ID}`}
          strategy="afterInteractive"
        />
      </>
    );
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${TRACKING_ID}`}
        strategy="afterInteractive"
      />
      <Script id="mwana-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${TRACKING_ID}', {
            page_path: window.location.pathname,
            anonymize_ip: true
          });
        `}
      </Script>
    </>
  );
}
