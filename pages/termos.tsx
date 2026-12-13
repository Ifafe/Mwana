import Head from "next/head";
import { Layout } from "../components/Layout";
import { AfricanPattern } from "../components/AfricanPattern";

export default function Termos() {
  return (
    <>
      <Head>
        <title>Termos de Uso | MWANA Angola</title>
      </Head>

      <Layout>
        {/* Single responsive header with single <h1> */}
        <section className="relative bg-background dark:bg-slate-950 md:bg-slate-950 text-slate-900 dark:text-white md:text-white overflow-hidden pt-24 pb-6 md:py-32 border-b border-slate-200/70 dark:border-slate-800 md:border-b-0">
          <AfricanPattern className="text-white" opacity={0.06} />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 md:text-center z-10">
            <h1 className="text-2xl md:text-5xl font-extrabold tracking-tight">Termos de Uso</h1>
            <p className="mt-2 md:mt-4 text-slate-500 dark:text-slate-400 md:text-slate-300 md:dark:text-slate-300 text-xs md:text-base font-medium">
              Última actualização: Dezembro 2026
            </p>
          </div>
        </section>

        <section className="py-8 md:py-20 bg-background dark:bg-slate-950 text-slate-700 dark:text-slate-300">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-4 md:space-y-6 text-sm md:text-base leading-relaxed">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 md:p-5 text-xs md:text-sm text-slate-600 dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-white">
                Aviso de Fase de Desenvolvimento:
              </strong>{" "}
              Este website encontra-se actualmente em desenvolvimento contínuo. Alguns dados, indicadores estatísticos, descrições de projectos, relatórios e referências institucionais apresentados têm carácter meramente ilustrativo ou preliminar e estão sujeitos a verificação e actualização sem aviso prévio, não constituindo declaração vinculativa definitiva.
            </div>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">1. Propriedade e Termos Gerais</h2>
            <p>
              O uso deste website é regulado pelos seguintes termos e condições. Ao navegar no portal institucional da MWANA, o utilizador concorda em cumprir e vincular-se a estes termos. Se não concordar com qualquer parte, solicitamos que não continue a utilizar o website.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">2. Propriedade Intelectual</h2>
            <p>
              Todos os materiais contidos neste portal (incluindo textos, padrões gráficos africanos personalizados, logótipos oficiais, descrições de projectos e relatórios de transparência em PDF) são de propriedade exclusiva da MWANA ou de parceiros licenciantes, estando sob a salvaguarda das leis de direitos de autor aplicáveis.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">3. Uso Permitido</h2>
            <p>
              O utilizador pode visualizar, descarregar relatórios de actividades para uso pessoal não-comercial e partilhar informações das nossas frentes de educação e saúde rurais desde que referencie a MWANA adequadamente. É estritamente proibido utilizar qualquer conteúdo deste portal para denegrir ou promover actos racistas, difamatórios ou contrários aos direitos básicos da infância angolana.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">4. Isenção de Responsabilidade</h2>
            <p>
              A informação contida neste website serve propósitos institucionais informativos e de captação de voluntariado e doações. Embora façamos todos os esforços para garantir que a prestação de contas e descrição das campanhas estão actualizadas, a MWANA não oferece garantias absolutas e isenta-se de qualquer prejuízo pelo uso incorrecto das informações, especialmente durante a presente fase de desenvolvimento do portal.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">5. Links para Terceiros</h2>
            <p>
              Este website contém links para sites terceiros (como prestadoras de processamento de pagamentos ou redes de parceiros). Não temos qualquer controlo sobre as suas políticas e práticas, pelo que declinamos qualquer responsabilidade legal decorrente do uso dessas ligações externas.
            </p>
          </div>
        </section>
      </Layout>
    </>
  );
}
