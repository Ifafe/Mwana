import Head from "next/head";
import { useEffect, useState } from "react";
import { Layout } from "../components/Layout";
import { AfricanPattern } from "../components/AfricanPattern";
import {
  COOKIE_CONSENT_EVENT,
  CookieConsentValue,
  getCookieConsent,
  setCookieConsent,
} from "../lib/cookieConsent";

export default function Cookies() {
  const [consent, setConsent] = useState<CookieConsentValue>(null);

  useEffect(() => {
    setConsent(getCookieConsent());

    const handleChange = (e: Event) => {
      const customEvent = e as CustomEvent<CookieConsentValue>;
      setConsent(customEvent.detail ?? getCookieConsent());
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, handleChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, handleChange);
  }, []);

  return (
    <>
      <Head>
        <title>Política de Cookies | MWANA Angola</title>
      </Head>

      <Layout>
        {/* Single responsive header with single <h1> */}
        <section className="relative bg-background dark:bg-slate-950 md:bg-slate-950 text-slate-900 dark:text-white md:text-white overflow-hidden pt-24 pb-6 md:py-32 border-b border-slate-200/70 dark:border-slate-800 md:border-b-0">
          <AfricanPattern className="text-white" opacity={0.06} />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 md:text-center z-10">
            <h1 className="text-2xl md:text-5xl font-extrabold tracking-tight">Política de Cookies</h1>
            <p className="mt-2 md:mt-4 text-slate-500 dark:text-slate-400 md:text-slate-300 md:dark:text-slate-300 text-xs md:text-base font-medium">
              Última actualização: Dezembro 2026
            </p>
          </div>
        </section>

        <section className="py-8 md:py-20 bg-background dark:bg-slate-950 text-slate-700 dark:text-slate-300">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-5 md:space-y-6 text-sm md:text-base leading-relaxed">
            {/* Interactive Cookie Preference Control */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 md:p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base md:text-lg font-bold text-slate-900 dark:text-white">
                    Gerir Preferências de Cookies
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Estado actual:{" "}
                    <strong className="text-slate-900 dark:text-white">
                      {consent === "accepted"
                        ? "Cookies essenciais + Google Analytics activos"
                        : consent === "rejected"
                        ? "Apenas cookies essenciais activos"
                        : "Ainda não definido"}
                    </strong>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setCookieConsent("accepted")}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-xs md:text-sm font-semibold transition-colors ${
                    consent === "accepted"
                      ? "bg-brand text-white"
                      : "bg-slate-900 dark:bg-brand text-white hover:bg-brand-dark"
                  }`}
                >
                  Aceitar Google Analytics
                </button>
                <button
                  type="button"
                  onClick={() => setCookieConsent("rejected")}
                  className={`min-h-[44px] rounded-xl border px-4 py-2 text-xs md:text-sm font-semibold transition-colors ${
                    consent === "rejected"
                      ? "border-brand text-brand dark:border-blue-400 dark:text-blue-400 bg-brand/5"
                      : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  Usar apenas essenciais
                </button>
              </div>
            </div>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">1. O que são Cookies?</h2>
            <p>
              Cookies são pequenos ficheiros de texto guardados no seu computador ou dispositivo móvel através do navegador de internet, retendo apenas informação genérica relacionada com as preferências de navegação dos utilizadores no portal institucional da MWANA.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">2. Como os Utilizamos</h2>
            <p>
              Utilizamos cookies para melhorar e optimizar a experiência do utilizador. Especificamente, recorremos aos seguintes tipos:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Cookies Necessários:</strong> Cruciais para o funcionamento técnico básico do website (ex.: navegação de páginas, segurança e registo da sua escolha de consentimento).</li>
              <li><strong>Cookies de Preferência:</strong> Utilizados para reter as escolhas do utilizador, tais como a selecção do tema claro ou escuro.</li>
              <li><strong>Cookies Analíticos (Google Analytics):</strong> Recolha anónima e agregada sobre como os utilizadores acedem ao nosso portal (ex.: páginas mais consultadas e desempenho móvel), carregados apenas após o seu consentimento explícito.</li>
            </ul>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">3. Google Analytics (GA4)</h2>
            <p>
              Quando o utilizador aceita cookies analíticos, este website utiliza o <strong>Google Analytics 4</strong>, um serviço de análise estatística prestado pela Google LLC, com anonimização de endereço IP activada (<code className="text-xs">anonymize_ip</code>). Os cookies principais utilizados são <code className="text-xs">_ga</code> e <code className="text-xs">_ga_*</code>, destinados exclusivamente a distinguir sessões agregadas e medir a utilidade dos conteúdos sem identificar pessoalmente qualquer visitante.
            </p>
            <p>
              Se o utilizador optar por <strong>Usar apenas essenciais</strong>, o script do Google Analytics não é carregado nem é enviada qualquer informação estatística.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">4. Gestão e Desactivação</h2>
            <p>
              O utilizador pode alterar a sua preferência a qualquer momento através dos controlos no topo desta página ou configurar o seu navegador para aceitar, recusar ou eliminar cookies. Por favor note que desactivar cookies essenciais pode impedir que determinadas funcionalidades de formulários ou o simulador de doação operem correctamente.
            </p>
          </div>
        </section>
      </Layout>
    </>
  );
}
