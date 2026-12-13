import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  COOKIE_CONSENT_EVENT,
  CookieConsentValue,
  getCookieConsent,
  setCookieConsent,
} from "../lib/cookieConsent";

export function CookieBanner() {
  const router = useRouter();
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

  if (!mounted || consent !== null || router.pathname === "/cookies") {
    return null;
  }

  const handleChoice = (value: "accepted" | "rejected") => {
    setConsent(value);
    setCookieConsent(value);
  };

  return (
    <aside
      role="dialog"
      aria-label="Aviso e preferências de cookies"
      className="fixed inset-x-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] md:inset-x-auto md:right-5 md:bottom-5 z-40 max-w-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-3 shadow-sm"
    >
      <div className="flex items-start justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100 dark:border-slate-800">
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          <strong className="font-semibold text-slate-700 dark:text-slate-200">Aviso:</strong>{" "}
          este portal encontra-se em fase de desenvolvimento; alguns dados, indicadores e conteúdos apresentados são meramente ilustrativos e sujeitos a actualização.
        </p>
        <button
          type="button"
          onClick={() => handleChoice("rejected")}
          aria-label="Fechar aviso de cookies"
          className="-mr-1 -mt-1 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
        >
          <X size={15} />
        </button>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
        Usamos cookies para estatísticas anónimas.{" "}
        <Link
          href="/cookies"
          className="text-slate-900 dark:text-white underline underline-offset-2 hover:text-brand dark:hover:text-blue-400"
        >
          Saber mais
        </Link>
      </p>

      <div className="mt-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="min-h-[36px] flex-1 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => handleChoice("rejected")}
          className="min-h-[36px] flex-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          Recusar
        </button>
      </div>
    </aside>
  );
}
