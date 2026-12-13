import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Layout } from "../components/Layout";
import { AfricanPattern } from "../components/AfricanPattern";
import { ResponsiveImage } from "../components/ResponsiveImage";
import {
  advisoryAreas,
  angolaProvinces,
  internshipTracks,
  sponsorshipTiers,
  trainingCourses,
} from "../data/siteData";
import { ArrowRight, Check } from "lucide-react";

type ServiceType = "formacao" | "assessoria" | "estagio" | "apadrinhamento";

interface ServiceRequestForm {
  nome: string;
  email: string;
  telefone: string;
  provincia: string;
  organizacao: string;
  detalhe: string;
  mensagem: string;
}

const serviceLabels: Record<
  ServiceType,
  { short: string; label: string; detailLabel: string; detailPlaceholder: string }
> = {
  formacao: {
    short: "Formações",
    label: "Formações (Cursos e Treinamentos)",
    detailLabel: "Formação pretendida",
    detailPlaceholder: "Selecione ou indique o curso pretendido",
  },
  assessoria: {
    short: "Assessoria",
    label: "Assessoria Técnica",
    detailLabel: "Área de assessoria",
    detailPlaceholder: "Ex.: Salvaguarda infantil, regularização de projecto, RSC",
  },
  estagio: {
    short: "Estágios",
    label: "Estágios",
    detailLabel: "Curso / Área de estágio",
    detailPlaceholder: "Ex.: Serviço Social — 4.º ano",
  },
  apadrinhamento: {
    short: "Apadrinhamento",
    label: "Apadrinhamento",
    detailLabel: "Modalidade de apadrinhamento",
    detailPlaceholder: "Ex.: Apadrinhamento Integral (25.000 Kz/mês)",
  },
};

export default function Servicos() {
  const [activeService, setActiveService] = useState<ServiceType>("formacao");
  const [submitted, setSubmitted] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ServiceRequestForm>();

  const jumpToForm = (service: ServiceType, prefillDetail?: string) => {
    setActiveService(service);
    setSubmitted(false);
    if (prefillDetail) {
      setValue("detalhe", prefillDetail);
    }
    document.getElementById("solicitar")?.scrollIntoView({ behavior: "smooth" });
  };

  const onSubmit = () => {
    setSubmitted(true);
    reset();
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <>
      <Head>
        <title>Serviços — Formações, Assessoria, Estágios e Apadrinhamento | MWANA Angola</title>
        <meta
          name="description"
          content="Formações em protecção infantil, assessoria técnica para centros e empresas, programas de estágio e apadrinhamento contínuo em Angola."
        />
      </Head>

      <Layout>
        {/* Mobile (< md): compact editorial header + 4 quick anchor pills */}
        <section className="md:hidden pt-24 pb-6 bg-background dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4 space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-brand dark:text-blue-400">
                Serviços &amp; Capacitação
              </p>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
                Formações, Assessoria, Estágios e Apadrinhamento.
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Capacitação técnica, apoio institucional, estágios supervisionados e apadrinhamento em Angola.
              </p>
            </div>

            <nav aria-label="Secções de serviços" className="grid grid-cols-2 gap-2">
              {[
                { href: "#formacoes", label: "Formações" },
                { href: "#assessoria", label: "Assessoria" },
                { href: "#estagios", label: "Estágios" },
                { href: "#apadrinhamento", label: "Apadrinhamento" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="min-h-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-brand hover:text-brand dark:hover:text-blue-400 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Desktop (>= md): Editorial Hero */}
        <section className="hidden md:block relative bg-slate-950 text-white overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
          <div className="absolute inset-0">
            <ResponsiveImage
              src="/images/noticia-formacao-docentes.jpg"
              alt="Sessão de formação e capacitação técnica da MWANA em Angola"
              sizes="100vw"
              desktopOnly
              className="h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/75 to-slate-950" />
          </div>

          <AfricanPattern className="text-white" opacity={0.04} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                Serviços &amp; Capacitação
              </p>
              <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight">
                Formações, Assessoria, Estágios e Apadrinhamento.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Para além da intervenção directa nas comunidades, a MWANA capacita profissionais, apoia associações locais, integra estagiários e liga padrinhos ao percurso educativo das crianças.
              </p>
            </div>

            {/* Clean editorial index strip */}
            <nav
              aria-label="Secções de serviços"
              className="mt-12 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {[
                { num: "01", href: "#formacoes", label: "Formações" },
                { num: "02", href: "#assessoria", label: "Assessoria" },
                { num: "03", href: "#estagios", label: "Estágios" },
                { num: "04", href: "#apadrinhamento", label: "Apadrinhamento" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group flex items-baseline gap-2.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  <span className="font-serif italic text-accent text-xs">{item.num}</span>
                  <span className="group-hover:underline underline-offset-4">{item.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* 1. Formações — Editorial Catalogue */}
        <section id="formacoes" className="scroll-mt-24 py-8 md:py-20 bg-background dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-[0.2em] text-brand dark:text-blue-400">
                01 · Cursos e Treinamentos
              </p>
              <h2 className="mt-1 md:mt-2 text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Formações Técnicas em Protecção Infantil
              </h2>
              <p className="mt-2 md:mt-3 text-sm md:text-base text-slate-600 dark:text-slate-300">
                Programas práticos com certificado para cuidadores, professores, assistentes sociais e equipas de centros de acolhimento.
              </p>
            </div>

            <div className="mt-5 md:mt-10 grid gap-px bg-slate-200/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800 rounded-xl md:rounded-2xl overflow-hidden md:grid-cols-2">
              {trainingCourses.map((course) => (
                <article
                  key={course.id}
                  className="flex flex-col justify-between bg-white dark:bg-slate-900 p-4 md:p-7"
                >
                  <div>
                    <p className="text-xs font-medium md:font-semibold normal-case md:uppercase tracking-normal md:tracking-wider text-slate-500 dark:text-slate-400">
                      <span className="text-brand dark:text-blue-400 font-bold">{course.format}</span>
                      {" · "}
                      {course.duration}
                    </p>

                    <h3 className="mt-2 md:mt-3 text-base md:text-xl font-extrabold text-slate-900 dark:text-white">
                      {course.title}
                    </h3>
                    <p className="mt-1.5 md:mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 md:line-clamp-none">
                      {course.summary}
                    </p>
                  </div>

                  <div className="mt-4 md:mt-6 pt-3 md:pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 md:gap-3">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="block font-semibold text-slate-800 dark:text-slate-200">
                        {course.nextCohort}
                      </span>
                      <span className="hidden md:inline">Público: {course.audience}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToForm("formacao", course.title)}
                      className="min-h-[44px] md:min-h-0 inline-flex items-center gap-1.5 text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-brand dark:text-blue-400 hover:underline self-start sm:self-center flex-shrink-0"
                    >
                      Inscrever-se
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Assessoria — Two-column editorial split */}
        <section
          id="assessoria"
          className="scroll-mt-24 py-8 md:py-20 bg-sand-100/75 dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:gap-12 lg:grid-cols-[0.85fr_1.35fr] items-start">
              <div className="space-y-3 md:space-y-4">
                <p className="text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-[0.2em] text-brand dark:text-blue-400">
                  02 · Apoio Institucional
                </p>
                <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Assessoria Técnica e Salvaguarda
                </h2>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Acompanhamos associações locais, escolas, centros de acolhimento e departamentos de responsabilidade social na implementação de padrões rigorosos de protecção infantil.
                </p>
                <div className="pt-1 md:pt-2">
                  <button
                    type="button"
                    onClick={() => jumpToForm("assessoria", "Diagnóstico de Assessoria Institucional")}
                    className="min-h-[44px] md:min-h-0 inline-flex items-center gap-2 rounded-xl md:rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold md:font-bold px-5 py-2.5 md:px-6 md:py-3 text-sm md:text-xs normal-case md:uppercase tracking-normal md:tracking-wider hover:opacity-90 transition"
                  >
                    Solicitar reunião técnica
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                {advisoryAreas.map((area) => (
                  <div
                    key={area.title}
                    className="py-4 md:py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3 md:gap-4"
                  >
                    <div className="space-y-1 md:space-y-1.5 max-w-xl">
                      <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white">
                        {area.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 md:line-clamp-none">
                        {area.description}
                      </p>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 pt-0.5 md:pt-1">
                        Entregável: <span className="text-slate-800 dark:text-slate-200">{area.deliverable}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToForm("assessoria", area.title)}
                      className="min-h-[44px] md:min-h-0 inline-flex items-center text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-brand dark:text-blue-400 hover:underline flex-shrink-0 self-start sm:mt-1"
                    >
                      Pedir proposta →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Estágios — Clean tabular list */}
        <section id="estagios" className="scroll-mt-24 py-8 md:py-20 bg-background dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-[0.2em] text-brand dark:text-blue-400">
                03 · Talento Jovem
              </p>
              <h2 className="mt-1 md:mt-2 text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Estágios Académicos e Profissionais
              </h2>
              <p className="mt-2 md:mt-3 text-sm md:text-base text-slate-600 dark:text-slate-300">
                Experiência supervisionada no terreno junto de equipas multidisciplinares em Angola.
              </p>
            </div>

            <div className="mt-5 md:mt-10 overflow-hidden rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200/80 dark:divide-slate-800">
              {internshipTracks.map((track) => (
                <div
                  key={track.area}
                  className="p-4 md:p-6 md:px-7 grid gap-2.5 md:gap-4 lg:grid-cols-[1.4fr_0.9fr_auto] lg:items-center"
                >
                  <div>
                    <h3 className="text-base md:text-lg font-extrabold text-slate-900 dark:text-white">
                      {track.area}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2 md:line-clamp-none">
                      {track.profile}
                    </p>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 space-y-0.5 md:space-y-1">
                    <p className="font-semibold text-slate-700 dark:text-slate-200">{track.locations}</p>
                    <p>Duração: {track.duration}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToForm("estagio", track.area)}
                    className="min-h-[44px] md:min-h-0 inline-flex items-center gap-1.5 text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-brand dark:text-blue-400 hover:underline justify-self-start lg:justify-self-end"
                  >
                    Candidatar-me
                    <ArrowRight size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Apadrinhamento — Dignified editorial grid (non-SaaS) */}
        <section
          id="apadrinhamento"
          className="scroll-mt-24 py-8 md:py-20 bg-sand-100/75 dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-[0.2em] text-brand dark:text-blue-400">
                  04 · Apoio Contínuo
                </p>
                <h2 className="mt-1 md:mt-2 text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Programa de Apadrinhamento
                </h2>
                <p className="mt-2 md:mt-3 text-sm md:text-base text-slate-600 dark:text-slate-300">
                  Sustente de forma contínua o percurso escolar, nutricional e emocional de crianças ou salas apoiadas pela MWANA.
                </p>
              </div>
              <Link
                href="/doacoes"
                className="min-h-[44px] md:min-h-0 inline-flex items-center text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-brand dark:text-blue-400 hover:underline self-start md:self-auto"
              >
                Prefere doação pontual? →
              </Link>
            </div>

            <div className="mt-5 md:mt-10 grid gap-px bg-slate-200/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800 rounded-xl md:rounded-2xl overflow-hidden lg:grid-cols-3">
              {sponsorshipTiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between bg-white dark:bg-slate-900 p-4 md:p-7 ${
                    tier.highlight ? "border-t-4 border-t-brand" : ""
                  }`}
                >
                  <div>
                    <h3 className="text-base md:text-lg font-extrabold text-slate-900 dark:text-white">
                      {tier.title}
                    </h3>
                    <p className="mt-1.5 md:mt-2 text-xl md:text-2xl font-extrabold text-brand dark:text-blue-400 tabular-nums">
                      {tier.amount}
                    </p>
                    <p className="mt-2.5 md:mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 md:line-clamp-none">
                      {tier.scope}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpToForm("apadrinhamento", `${tier.title} (${tier.amount})`)}
                    className={`mt-5 md:mt-7 min-h-[44px] md:min-h-0 w-full inline-flex items-center justify-center gap-2 rounded-xl md:rounded-full py-3 text-sm md:text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider transition ${
                      tier.highlight
                        ? "bg-brand text-white hover:bg-brand-dark"
                        : "border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white hover:border-brand hover:text-brand dark:hover:text-blue-400"
                    }`}
                  >
                    Quero apadrinhar
                    <ArrowRight size={14} />
                  </button>
                </div>
              ))}
            </div>

            <p className="mt-5 md:mt-6 text-xs md:text-sm text-slate-600 dark:text-slate-400 border-l-2 border-brand pl-3.5 md:pl-4 max-w-3xl leading-relaxed line-clamp-2 md:line-clamp-none">
              <strong className="text-slate-900 dark:text-white">Compromisso de salvaguarda:</strong>{" "}
              A MWANA não expõe rostos nem dados privados de menores. Os padrinhos recebem relatórios semestrais de assiduidade escolar, nutrição e progresso comunitário.
            </p>
          </div>
        </section>

        {/* Contextual Request Form — single #solicitar & single <form> */}
        <section id="solicitar" className="scroll-mt-24 py-8 md:py-24 bg-background dark:bg-slate-950">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-[0.2em] text-brand dark:text-blue-400">
                Inscrição &amp; Contacto Directo
              </p>
              <h2 className="mt-1 md:mt-2 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Submeta o seu pedido
              </h2>
              <p className="mt-1.5 md:mt-2 text-sm text-slate-600 dark:text-slate-300">
                Selecione o serviço abaixo. A equipa responsável responde em até 5 dias úteis.
              </p>
            </div>

            <div className="mt-5 md:mt-8 rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-10 shadow-none md:shadow-card">
              {/* Underlined institutional tabs */}
              <div className="flex flex-wrap gap-4 md:gap-6 border-b border-slate-200 dark:border-slate-800 mb-5 md:mb-7">
                {(Object.keys(serviceLabels) as ServiceType[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setActiveService(key);
                      setSubmitted(false);
                    }}
                    className={`min-h-[44px] md:min-h-0 pb-2.5 md:pb-3.5 text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider border-b-2 -mb-px transition-colors ${
                      activeService === key
                        ? "border-brand text-brand dark:border-blue-400 dark:text-blue-400"
                        : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {serviceLabels[key].short}
                  </button>
                ))}
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                    <Check size={22} />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Pedido registado com sucesso
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    Recebemos a sua solicitação para <strong>{serviceLabels[activeService].label}</strong>. Entraremos em contacto brevemente.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-5">
                  <div className="grid gap-4 md:gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="servico-nome"
                        className="block text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                      >
                        Nome Completo
                      </label>
                      <input
                        id="servico-nome"
                        type="text"
                        {...register("nome", { required: "O nome é obrigatório" })}
                        className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 md:py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                      />
                      {errors.nome && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.nome.message}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="servico-email"
                        className="block text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="servico-email"
                        type="email"
                        {...register("email", {
                          required: "O email é obrigatório",
                          pattern: { value: /^\S+@\S+$/i, message: "Email inválido" },
                        })}
                        className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 md:py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 md:gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="servico-telefone"
                        className="block text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                      >
                        Telemóvel
                      </label>
                      <input
                        id="servico-telefone"
                        type="tel"
                        placeholder="+244 9XX XXX XXX"
                        {...register("telefone", { required: "O telemóvel é obrigatório" })}
                        className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 md:py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                      />
                      {errors.telefone && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.telefone.message}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="servico-provincia"
                        className="block text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                      >
                        Província
                      </label>
                      <select
                        id="servico-provincia"
                        {...register("provincia", { required: "Selecione a província" })}
                        className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 md:py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                      >
                        <option value="">Selecione...</option>
                        {angolaProvinces.map((prov) => (
                          <option key={prov} value={prov}>
                            {prov}
                          </option>
                        ))}
                        <option value="Internacional">Diáspora / Internacional</option>
                      </select>
                      {errors.provincia && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.provincia.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 md:gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="servico-detalhe"
                        className="block text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                      >
                        {serviceLabels[activeService].detailLabel}
                      </label>
                      <input
                        id="servico-detalhe"
                        type="text"
                        placeholder={serviceLabels[activeService].detailPlaceholder}
                        {...register("detalhe", { required: "Indique o detalhe pretendido" })}
                        className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 md:py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                      />
                      {errors.detalhe && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.detalhe.message}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="servico-organizacao"
                        className="block text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                      >
                        {activeService === "estagio"
                          ? "Universidade / Instituto (Opcional)"
                          : "Organização / Empresa (Opcional)"}
                      </label>
                      <input
                        id="servico-organizacao"
                        type="text"
                        {...register("organizacao")}
                        className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 md:py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="servico-mensagem"
                      className="block text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                    >
                      Observações / Disponibilidade
                    </label>
                    <textarea
                      id="servico-mensagem"
                      rows={3}
                      placeholder="Indique datas preferenciais, número de participantes ou questões específicas..."
                      {...register("mensagem")}
                      className="w-full rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 md:py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[44px] w-full inline-flex items-center justify-center rounded-xl md:rounded-full bg-brand text-white font-semibold md:font-bold py-3.5 md:py-4 text-sm md:text-xs normal-case md:uppercase tracking-normal md:tracking-wider transition hover:bg-brand-dark"
                  >
                    Enviar Pedido — {serviceLabels[activeService].short}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
