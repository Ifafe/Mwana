import Head from "next/head";
import Link from "next/link";
import { Layout } from "../components/Layout";
import { SectionHeading } from "../components/SectionHeading";
import { CTASection } from "../components/CTASection";
import { AfricanPattern } from "../components/AfricanPattern";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { programCards } from "../data/siteData";
import { ShieldCheck, BookOpen, HeartPulse, Sprout, ArrowRight } from "lucide-react";

export default function Programas() {
  const desktopIcons = [
    <ShieldCheck key="shield" size={28} className="text-brand dark:text-blue-400" />,
    <BookOpen key="book" size={28} className="text-brand dark:text-blue-400" />,
    <HeartPulse key="health" size={28} className="text-brand dark:text-blue-400" />,
    <Sprout key="community" size={28} className="text-brand dark:text-blue-400" />,
  ];

  const mobileIcons = [
    <ShieldCheck key="shield-sm" size={18} className="text-brand dark:text-blue-400 flex-shrink-0 mt-0.5" />,
    <BookOpen key="book-sm" size={18} className="text-brand dark:text-blue-400 flex-shrink-0 mt-0.5" />,
    <HeartPulse key="health-sm" size={18} className="text-brand dark:text-blue-400 flex-shrink-0 mt-0.5" />,
    <Sprout key="community-sm" size={18} className="text-brand dark:text-blue-400 flex-shrink-0 mt-0.5" />,
  ];

  const methodSteps = [
    {
      title: "1. Co-Diagnóstico Local",
      description:
        "Nunca iniciamos um programa sem diálogo prévio com as autoridades tradicionais (sobas), comités de mães e professores da localidade.",
    },
    {
      title: "2. Capacitação e Autonomia",
      description:
        "Privilegiamos a formação de quadros locais — enfermeiros comunitários e professores da própria província — promovendo emprego local e continuidade autónoma.",
    },
    {
      title: "3. Monitorização Independente",
      description:
        "Avaliamos trimestralmente os indicadores-chave (desnutrição infantil, assiduidade escolar e acesso a água) e publicamos os resultados no portal da transparência.",
    },
  ];

  return (
    <>
      <Head>
        <title>Nossos Programas | MWANA Angola</title>
        <meta
          name="description"
          content="Conheça os programas estratégicos de intervenção social da MWANA nas áreas de protecção infantil, saúde materno-infantil, nutrição e educação inclusiva em Angola."
        />
      </Head>

      <Layout>
        {/* Mobile (< md): compact editorial header */}
        <section className="md:hidden pt-24 pb-6 bg-background dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Nossos Programas
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Conheça os pilares estratégicos de intervenção contínua que orientam a nossa presença nas comunidades angolanas.
            </p>
          </div>
        </section>

        {/* Desktop (>= md): full dark photo hero */}
        <section className="hidden md:block relative bg-slate-950 text-white overflow-hidden py-40">
          <div className="absolute inset-0">
            <ResponsiveImage
              src="/images/sobre-educacao-huambo.jpg"
              alt="Programa de educação inclusiva MWANA em Angola"
              className="h-full w-full object-cover opacity-35"
              sizes="100vw"
              desktopOnly
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/70 to-slate-950/85" />
          </div>

          <AfricanPattern className="text-white" opacity={0.06} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center z-10">
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
              Nossos Programas
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-xl text-slate-200 leading-relaxed font-medium">
              Conheça os pilares estratégicos de intervenção contínua que orientam a nossa presença nas comunidades angolanas.
            </p>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="py-10 md:py-24 bg-background dark:bg-slate-950 relative overflow-hidden">
          <AfricanPattern className="text-slate-900 dark:text-white" opacity={0.015} />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeading
              eyebrow="Eixos de Actuação"
              title="Pilares de Intervenção Estrutural"
              description="Acreditamos numa abordagem integrada. Cada programa reforça os demais para assegurar mudanças sustentáveis e duradouras."
            />

            {/* Mobile (< md): compact 4-pillar hairline list without heavy icon-box wrappers */}
            <div className="md:hidden mt-6 divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-4">
              {programCards.map((program, index) => (
                <div key={program.title} className="py-4 flex items-start gap-3">
                  {mobileIcons[index] || mobileIcons[0]}
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {program.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop (>= md): full 2-col card grid */}
            <div className="hidden md:grid mt-14 gap-7 md:grid-cols-2">
              {programCards.map((program, index) => (
                <div
                  key={program.title}
                  className="flex flex-row gap-6 p-8 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 dark:bg-brand/20 flex-shrink-0">
                    {desktopIcons[index] || desktopIcons[0]}
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {program.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Program Approach */}
        <section className="py-10 md:py-24 bg-sand-100/75 dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:gap-12 lg:grid-cols-2 items-center">
              <div>
                <span className="text-xs font-semibold md:font-bold md:uppercase md:tracking-[0.2em] text-brand dark:text-blue-400">
                  O Nosso Método de Trabalho
                </span>
                <h2 className="mt-2 md:mt-3 text-xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  Como garantimos eficácia em cada comunidade angolana
                </h2>

                {/* Mobile (< md): compact 3-step hairline list */}
                <div className="md:hidden mt-5 divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-4">
                  {methodSteps.map((step) => (
                    <div key={step.title} className="py-3.5 space-y-1">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {step.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Desktop (>= md): full spaced steps */}
                <div className="hidden md:block mt-8 space-y-6">
                  {methodSteps.map((step) => (
                    <div key={step.title} className="space-y-1.5">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                        {step.title}
                      </h4>
                      <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hidden md:block relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sand-100 dark:bg-slate-900 shadow-card ring-1 ring-slate-900/5 dark:ring-white/10">
                <ResponsiveImage
                  src="/images/comunidade-voluntariado.jpg"
                  alt="Reunião comunitária com líderes locais e voluntários em Angola"
                  className="h-full w-full object-cover"
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  desktopOnly
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bridge to Services & Shelter Network */}
        <section className="py-8 md:py-16 bg-background dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 md:gap-6 md:grid-cols-2">
              <div className="rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7 shadow-none md:shadow-card flex flex-col justify-between gap-4 md:gap-5">
                <div className="space-y-1.5 md:space-y-2">
                  <span className="text-xs font-semibold md:font-bold md:uppercase md:tracking-[0.18em] text-brand dark:text-blue-400">
                    Serviços e Capacitação
                  </span>
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white">
                    Formações, Assessoria, Estágios e Apadrinhamento
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Consulte os nossos cursos técnicos, peça assessoria institucional, candidate-se a um estágio ou apadrinhe o percurso de uma criança.
                  </p>
                </div>
                <Link
                  href="/servicos"
                  className="min-h-[44px] md:min-h-0 inline-flex items-center gap-2 text-sm md:text-xs font-semibold md:font-bold md:uppercase md:tracking-wider text-brand dark:text-blue-400 hover:underline"
                >
                  Explorar Serviços
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7 shadow-none md:shadow-card flex flex-col justify-between gap-4 md:gap-5">
                <div className="space-y-1.5 md:space-y-2">
                  <span className="text-xs font-semibold md:font-bold md:uppercase md:tracking-[0.18em] text-terracotta dark:text-red-400">
                    Rede de Protecção
                  </span>
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white">
                    Centros de Acolhimento e Rede de Apoio
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Encontre o centro de acolhimento mais próximo em caso de vulnerabilidade infantil, aceda à linha 15015 ou cadastre o seu centro.
                  </p>
                </div>
                <Link
                  href="/centros"
                  className="min-h-[44px] md:min-h-0 inline-flex items-center gap-2 text-sm md:text-xs font-semibold md:font-bold md:uppercase md:tracking-wider text-brand dark:text-blue-400 hover:underline"
                >
                  Abrir Localizador de Centros
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CTASection
            eyebrow="Partilhe da nossa caminhada"
            title="Deseja financiar um programa específico?"
            description="Entre em contacto para conhecer a nossa carteira de programas anuais e como a sua empresa pode apoiar uma comunidade em Angola."
            buttonLabel="Tornar-se Parceiro"
            buttonHref="/parceiros"
            image="/images/noticia-formacao-docentes.jpg"
          />
        </div>
      </Layout>
    </>
  );
}
