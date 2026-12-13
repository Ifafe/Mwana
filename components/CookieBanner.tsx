import Link from "next/link";
import { useEffect, useState } from "react";
import {
  COOKIE_CONSENT_EVENT,
  CookieConsentValue,
  getCookieConsent,
  setCookieConsent,
} from "../lib/cookieConsent";

export function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [consent, setConsent] = useState<CookieConsentValue>(null);

  useEffect(() => {
    setConsent(getCookieConsent());
    setMounted(true);

    const handleConsentChange = (e: Event) => {
      const customEvent = e as CustomEvent<CookieConsentValue>;
      setConsent(customEvent.detail ?? getCookieConsent());
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
    };
  }, []);

  if (!mounted || consent !== null) {
    return null;
  }

  return (
    <aside
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed inset-x-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] md:inset-x-auto md:right-6 md:bottom-6 z-40 max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-lg"
    >
      <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        Utilizamos cookies essenciais e, com o seu consentimento,{" "}
        <strong className="font-semibold text-slate-900 dark:text-white">Google Analytics</strong>{" "}
        para melhorar o portal.{" "}
        <Link
          href="/cookies"
          className="text-brand dark:text-blue-400 underline underline-offset-2 hover:text-brand-dark"
        >
          Política de Cookies
        </Link>
        .
      </p>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setCookieConsent("accepted")}
          className="min-h-[40px] flex-1 rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => setCookieConsent("rejected")}
          className="min-h-[40px] flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          Apenas essenciais
        </button>
      </div>
    </aside>
  );
}
