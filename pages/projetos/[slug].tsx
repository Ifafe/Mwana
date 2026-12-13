import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import { Layout } from "../../components/Layout";
import { AfricanPattern } from "../../components/AfricanPattern";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import { allProjects, type ProjectItem } from "../../data/siteData";
import { MapPin, Users, Activity, Calendar, ArrowLeft, Heart, Building2 } from "lucide-react";

interface DetalheProjetoProps {
  project: ProjectItem;
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: allProjects.map((project) => ({
      params: { slug: project.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<DetalheProjetoProps> = async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return { notFound: true };
  }

  return {
    props: { project },
  };
};

export default function DetalheProjeto({ project }: DetalheProjetoProps) {
  return (
    <>
      <Head>
        <title>{project.title} | MWANA Angola</title>
        <meta name="description" content={project.description} />
      </Head>

      <Layout>
        {/* Dynamic Project Header: compact light/dark on mobile, full dark photo hero on desktop */}
        <section className="relative bg-background dark:bg-slate-950 md:bg-slate-950 text-slate-900 dark:text-white md:text-white overflow-hidden pt-24 pb-6 md:py-40 border-b border-slate-200/70 dark:border-slate-800 md:border-b-0">
          <div className="hidden md:block absolute inset-0">
            <ResponsiveImage
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover opacity-35"
              sizes="100vw"
              desktopOnly
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/70 to-slate-950/90" />
          </div>

          <AfricanPattern className="text-white" opacity={0.06} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
            <div className="max-w-3xl space-y-3 md:space-y-4">
              <Link
                href="/projetos"
                className="min-h-[44px] md:min-h-0 inline-flex items-center gap-2 text-xs font-semibold md:font-bold md:uppercase md:tracking-wider text-brand dark:text-blue-400 md:text-accent md:dark:text-accent hover:underline md:mb-2"
              >
                <ArrowLeft size={14} /> Voltar para Projectos
              </Link>
              <div>
                <span className="inline-block rounded-full bg-brand px-3.5 py-1 text-xs font-semibold md:font-bold md:uppercase md:tracking-wider text-white">
                  {project.category}
                </span>
              </div>
              <h1 className="text-2xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-white">
                {project.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-300 md:text-slate-200 md:dark:text-slate-200 font-medium">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} className="text-brand dark:text-blue-400 md:text-accent md:dark:text-accent" />
                  {project.location}
                </span>
                {project.sponsor ? (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700 md:border-white/20 bg-white/80 dark:bg-slate-900/70 md:bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 md:text-white">
                    <Building2 size={13} className="text-brand dark:text-blue-400 md:text-accent" />
                    Financiado por <strong className="font-semibold">{project.sponsor.name}</strong>
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* Content & Details Grid */}
        <section className="py-8 md:py-20 bg-background dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:gap-12 lg:grid-cols-[1.8fr_1fr]">
              {/* Left Side: Editorial Content */}
              <div className="space-y-6 md:space-y-8">
                <div className="overflow-hidden rounded-xl md:rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-none md:shadow-card">
                  <ResponsiveImage
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-[16/10] object-cover"
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    priority
                  />
                </div>

                <div className="space-y-4 md:space-y-5">
                  <h2 className="text-xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
                    Sobre a Iniciativa
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 text-sm md:text-lg leading-relaxed whitespace-pre-line">
                    {project.content}
                  </p>
                  <p className="hidden md:block text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
                    Através do nosso modelo de acompanhamento de proximidade, avaliamos trimestralmente os avanços do projecto juntamente com os comités comunitários parceiros. O seu apoio directo a este projecto garante a reposição de materiais didácticos, assistência clínica contínua e a manutenção das infra-estruturas no terreno.
                  </p>
                </div>

                {/* Progress bar */}
                <div className="rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-8 space-y-4 shadow-none md:shadow-card">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold md:font-bold md:uppercase md:tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      Angariação de Fundos
                    </span>
                    <span className="text-sm font-extrabold text-brand dark:text-blue-400 tabular-nums">
                      {project.percent}% Concluído
                    </span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand dark:bg-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.max(0, project.percent))}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="text-xs md:uppercase md:tracking-wider text-slate-400">Angariado</p>
                      <p className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                        {project.raised}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs md:uppercase md:tracking-wider text-slate-400">Meta do Projecto</p>
                      <p className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                        {project.target}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Sidebar */}
              <div className="space-y-6 md:space-y-7">
                <div className="rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-7 shadow-none md:shadow-card space-y-5 md:space-y-6">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white md:uppercase md:tracking-[0.16em] pb-3 md:pb-4 border-b border-slate-100 dark:border-slate-800">
                    Detalhes do Impacto
                  </h3>
                  <div className="space-y-4">
                    {project.sponsor ? (
                      <div className="flex items-center gap-3 md:gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                        {project.sponsor.logo ? (
                          <img
                            src={project.sponsor.logo}
                            alt={project.sponsor.name}
                            width={40}
                            height={40}
                            className="h-10 w-10 rounded-lg object-contain bg-white p-1 border border-slate-200 dark:border-slate-700 flex-shrink-0"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-sand-50 dark:bg-slate-800 text-xs font-extrabold tracking-tight text-brand dark:text-blue-400 flex-shrink-0">
                            {project.sponsor.shortMark || <Building2 size={16} />}
                          </div>
                        )}
                        <div>
                          <p className="text-xs md:uppercase md:tracking-wider text-slate-400">
                            {project.sponsor.role || "Financiado por"}
                          </p>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {project.sponsor.name}
                          </p>
                        </div>
                      </div>
                    ) : null}
                    <div className="flex items-center gap-3 md:gap-4">
                      <Users size={18} className="md:hidden text-brand dark:text-blue-400 flex-shrink-0" />
                      <div className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl bg-sand-100 dark:bg-slate-800 text-brand dark:text-blue-400">
                        <Users size={18} />
                      </div>
                      <div>
                        <p className="text-xs md:uppercase md:tracking-wider text-slate-400">Beneficiários</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{project.beneficiaries}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                      <MapPin size={18} className="md:hidden text-brand dark:text-blue-400 flex-shrink-0" />
                      <div className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl bg-sand-100 dark:bg-slate-800 text-brand dark:text-blue-400">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <p className="text-xs md:uppercase md:tracking-wider text-slate-400">Localização</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{project.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                      <Activity size={18} className="md:hidden text-brand dark:text-blue-400 flex-shrink-0" />
                      <div className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl bg-sand-100 dark:bg-slate-800 text-brand dark:text-blue-400">
                        <Activity size={18} />
                      </div>
                      <div>
                        <p className="text-xs md:uppercase md:tracking-wider text-slate-400">Estado do Projecto</p>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold mt-0.5 ${
                            project.status === "Concluído"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                      <Calendar size={18} className="md:hidden text-brand dark:text-blue-400 flex-shrink-0" />
                      <div className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl bg-sand-100 dark:bg-slate-800 text-brand dark:text-blue-400">
                        <Calendar size={18} />
                      </div>
                      <div>
                        <p className="text-xs md:uppercase md:tracking-wider text-slate-400">Cronograma</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{project.date}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specific donation box */}
                <div className="rounded-xl md:rounded-2xl bg-brand text-white p-5 md:p-7 shadow-none md:shadow-xl relative overflow-hidden space-y-4 md:space-y-5">
                  <AfricanPattern className="text-white" opacity={0.07} />

                  <div className="relative z-10 space-y-3 md:space-y-4">
                    <div className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                      <Heart size={20} className="fill-white text-white" />
                    </div>
                    <h4 className="text-lg md:text-2xl font-extrabold tracking-tight leading-snug">
                      Apoie este Projecto Específico
                    </h4>
                    <p className="text-sm text-blue-100 leading-relaxed">
                      Todas as doações efectuadas com referência a esta iniciativa são canalizadas directamente para a sua execução no terreno.
                    </p>
                    <div className="pt-1 md:pt-2">
                      <Link
                        href={`/doacoes?ref=${project.slug}`}
                        className="min-h-[44px] inline-flex w-full items-center justify-center rounded-xl md:rounded-full bg-accent text-slate-950 font-bold py-3 md:py-3.5 text-center text-sm md:text-xs md:uppercase md:tracking-wider transition hover:bg-yellow-400 shadow-none md:shadow-md"
                      >
                        Apoiar Agora
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
