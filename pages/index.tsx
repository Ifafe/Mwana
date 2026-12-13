import Head from "next/head";
import Link from "next/link";
import { Layout } from "../components/Layout";
import { StatCard } from "../components/StatCard";
import { ProjectCard } from "../components/ProjectCard";
import { NewsCard } from "../components/NewsCard";
import { PartnerCarousel } from "../components/PartnerCarousel";
import { CTASection } from "../components/CTASection";
import { SectionHeading } from "../components/SectionHeading";
import { AfricanPattern } from "../components/AfricanPattern";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { heroStats, featuredProjects, allProjects, newsArticles, partnerLogos } from "../data/siteData";
import { MapPin, PhoneCall, ArrowRight, Building2 } from "lucide-react";

export default function Home() {
  return (
    <>
      <Head>
        <title>MWANA | Protecção, Educação e Impacto Social para Crianças em Angola</title>
        <meta
          name="description"
          content="A MWANA é uma organização sem fins lucrativos dedicada à protecção da criança, saúde comunitária, inclusão e combate à vulnerabilidade infantil em Angola."
        />
        <meta property="og:title" content="MWANA | Protecção e Impacto Social em Angola" />
        <meta property="og:description" content="Unindo esforços pela educação, nutrição e salvaguarda das crianças angolanas." />
        <meta property="og:image" content="/logo.png" />
      </Head>

      <Layout hasMobileHero>
        {/* 1. Hero Section */}
        <section className="relative min-h-[360px] md:min-h-[92vh] flex items-center bg-slate-950 text-white overflow-hidden pt-20 pb-6 md:pt-28 md:pb-0">
          {/* Background image & directional overlay */}
          <div className="absolute inset-0 z-0">
            <ResponsiveImage
              src="/images/hero-angola.jpg"
              alt="Crianças angolanas sorrindo a caminho da escola no Huambo"
              priority
              mobileMax480
              sizes="100vw"
              className="h-full w-full object-cover object-[center_25%] opacity-65"
            />
            {/* Mobile: uniform vertical gradient for full-width legibility */}
            <div className="md:hidden absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-slate-950/45" />
            {/* Desktop: original directional overlays preserved */}
            <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/25" />
            <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
          </div>

          <AfricanPattern className="text-white" opacity={0.03} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 md:py-24 z-10 w-full">
            <div className="max-w-3xl space-y-3.5 md:space-y-8">
              <h1 className="text-[26px] leading-[1.15] sm:text-3xl md:text-6xl font-extrabold md:leading-tight tracking-tight">
                Criar oportunidades para <span className="text-accent">transformar vidas</span>.
              </h1>

              {/* Mobile concise 1-sentence subtitle */}
              <p className="md:hidden text-sm text-slate-200 leading-snug font-medium">
                Educação, saúde pediátrica e centros de acolhimento seguros em Angola.
              </p>

              {/* Desktop full subtitle */}
              <p className="hidden md:block text-xl text-slate-200 leading-relaxed font-medium">
                A MWANA promove educação inclusiva, cuidados pediátricos essenciais, nutrição e a salvaguarda de direitos para milhares de crianças e suas famílias em comunidades em risco.
              </p>

              {/* Mobile 2 clean decisive CTAs */}
              <div className="md:hidden grid grid-cols-[1.35fr_1fr] gap-2.5 pt-1">
                <Link
                  href="/centros"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-slate-950 font-semibold px-4 py-2.5 text-sm transition-colors hover:bg-yellow-400"
                >
                  <MapPin size={16} />
                  <span>Achar Centro</span>
                </Link>
                <a
                  href="tel:15015"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-400/50 bg-red-950/60 text-red-100 font-semibold px-3 py-2.5 text-sm transition-colors hover:bg-red-900/70"
                >
                  <PhoneCall size={15} />
                  <span>SOS 15015</span>
                </a>
              </div>

              {/* Desktop CTAs */}
              <div className="hidden md:flex md:flex-row gap-4">
                <Link
                  href="/projetos"
                  className="inline-flex items-center justify-center rounded-full bg-brand text-white font-bold px-8 py-4 text-sm uppercase tracking-wider transition hover:bg-blue-600 shadow-lg shadow-brand/20"
                >
                  Conhecer Projectos
                </Link>
                <Link
                  href="/doacoes"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 text-white font-bold px-8 py-4 text-sm uppercase tracking-wider transition hover:bg-white/20 md:backdrop-blur-sm"
                >
                  Fazer Doação
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Stats Section */}
        {/* Mobile (< md): compact 2x2 hairline metric grid */}
        <section className="md:hidden px-4 pt-4 bg-background dark:bg-slate-950">
          <div className="grid grid-cols-2 gap-px bg-slate-200/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-slate-900 p-4">
                <p className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Desktop (>= md): overlapping StatCard grid */}
        <section className="hidden md:block relative z-20 -mt-14 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <StatCard value={stat.value} label={stat.label} />
              </div>
            ))}
          </div>
        </section>

        {/* 2b. Child Protection & Nearest Shelter Quick Access (Desktop >= md; mobile Hero already has Achar Centro + SOS 15015) */}
        <section className="hidden md:block pt-12 pb-2 bg-background dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 border-l-4 border-l-terracotta bg-white dark:bg-slate-900 p-4 md:p-6 md:px-8 shadow-none md:shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-[0.18em] text-terracotta dark:text-red-400">
                  Apoio Imediato · Protecção Infantil
                </p>
                <h2 className="text-base md:text-xl font-extrabold text-slate-900 dark:text-white">
                  Encontrou uma criança perdida ou em vulnerabilidade?
                </h2>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300">
                  Localize o centro de acolhimento mais perto de si ou accione de imediato a rede oficial de protecção em Angola.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 md:gap-3 flex-shrink-0">
                <Link
                  href="/centros"
                  className="min-h-[44px] md:min-h-0 inline-flex items-center justify-center gap-2 rounded-xl md:rounded-full bg-brand text-white font-semibold md:font-bold px-4 py-2.5 md:px-5 md:py-3 text-sm md:text-xs normal-case md:uppercase tracking-normal md:tracking-wider hover:bg-brand-dark transition-colors"
                >
                  <MapPin size={15} />
                  <span>Achar centro mais próximo</span>
                  <ArrowRight size={14} className="hidden md:inline" />
                </Link>
                <a
                  href="tel:15015"
                  className="min-h-[44px] md:min-h-0 inline-flex items-center justify-center gap-2 rounded-xl md:rounded-full border border-terracotta/50 text-terracotta dark:text-red-400 font-semibold md:font-bold px-4 py-2.5 md:px-5 md:py-3 text-sm md:text-xs normal-case md:uppercase tracking-normal md:tracking-wider hover:bg-terracotta hover:text-white transition-colors tabular-nums"
                >
                  <PhoneCall size={15} />
                  <span>SOS Criança · 15015</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Sobre Section */}
        <section className="py-8 md:py-24 bg-background dark:bg-slate-950 relative overflow-hidden">
          <AfricanPattern className="text-slate-900 dark:text-white" opacity={0.025} />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Mobile (< md): quiet editorial mission summary directly on canvas */}
            <div className="md:hidden space-y-2">
              <span className="text-xs font-semibold text-brand dark:text-blue-400">
                Quem somos
              </span>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
                Protecção infantil e desenvolvimento comunitário em Angola.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Actuamos em Luanda, Huambo, Moxico, Benguela e Cabinda em educação, nutrição e salvaguarda de direitos.
              </p>
              <Link
                href="/sobre"
                className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-blue-400 hover:underline pt-0.5"
              >
                <span>Conhecer a nossa história</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Desktop (>= md): full 2-column Quem Somos */}
            <div className="hidden md:grid gap-12 lg:grid-cols-2 items-center">
              {/* Image side */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-sand-100 dark:bg-slate-900 shadow-card ring-1 ring-slate-900/5 dark:ring-white/10">
                <ResponsiveImage
                  src="/images/sobre-educacao-huambo.jpg"
                  alt="Professora angolana a orientar alunos numa sala de aula no Huambo"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  desktopOnly
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-xl bg-slate-950/75 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-white">
                  Huambo · Ensino Primário Comunitário
                </div>
              </div>

              {/* Text side */}
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand dark:text-blue-400">
                    Quem Somos
                  </span>
                  <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                    Dedicados à protecção infantil e ao desenvolvimento das comunidades em Angola.
                  </h2>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
                  Trabalhamos nas províncias mais vulneráveis de Angola — de Luanda ao Huambo, Moxico, Benguela e Cabinda — promovendo a escolarização contínua das crianças, a segurança nutricional das famílias e o empoderamento comunitário através de metodologias participativas locais.
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
                  Acreditamos num futuro onde cada criança angolana cresça protegida, livre da vulnerabilidade social e equipada com as ferramentas educativas necessárias para liderar a sua própria história.
                </p>
                <div className="pt-2">
                  <Link
                    href="/sobre"
                    className="inline-flex items-center justify-center rounded-full bg-brand text-white font-bold px-8 py-3.5 text-xs uppercase tracking-wider transition hover:bg-brand-dark shadow-sm"
                  >
                    Conhecer a Nossa História
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Projectos em Destaque */}
        <section className="py-8 md:py-24 bg-sand-100/75 dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="No Terreno"
              title="Projectos em Destaque"
              description="Iniciativas activas nas províncias de Angola com impacto directo na educação, saúde pediátrica e protecção infantil."
            />

            {/* Mobile (< md): top 2 compact hairline cards, no card photos */}
            <div className="md:hidden space-y-4">
              <div className="divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                {featuredProjects.slice(0, 2).map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projetos/${project.slug}`}
                    className="block p-4 space-y-2.5 hover:bg-sand-50 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{project.location}</span>
                      <span className="font-bold text-brand dark:text-blue-400 tabular-nums">
                        {project.percent}%
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {project.title}
                    </h3>
                    {project.sponsor ? (
                      <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <Building2 size={12} className="text-slate-400 flex-shrink-0" />
                        <span>
                          Financiado por{" "}
                          <strong className="font-semibold text-slate-700 dark:text-slate-200">
                            {project.sponsor.name}
                          </strong>
                        </span>
                      </p>
                    ) : null}
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand dark:bg-blue-500"
                        style={{ width: `${Math.min(100, Math.max(0, project.percent))}%` }}
                      />
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/projetos"
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold px-4 py-2.5 text-sm hover:border-brand hover:text-brand dark:hover:text-blue-400 transition-colors"
              >
                <span>Ver todos ({allProjects.length})</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Desktop (>= md): full 3-card grid */}
            <div className="hidden md:grid mt-12 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  title={project.title}
                  description={project.description}
                  category={project.category}
                  image={project.image}
                  location={project.location}
                  percent={project.percent}
                  sponsor={project.sponsor}
                  href={`/projetos/${project.slug}`}
                  desktopOnly
                />
              ))}
            </div>
            <div className="hidden md:block mt-14 text-center">
              <Link
                href="/projetos"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold px-8 py-3.5 text-xs uppercase tracking-wider transition hover:border-brand hover:text-brand dark:hover:text-blue-400 shadow-sm"
              >
                Ver Todos os Projectos
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Notícias Recentes */}
        <section className="py-8 md:py-24 bg-background dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Actualidade"
              title="Notícias & Histórias"
              description="Acompanhe os avanços no terreno, acordos institucionais e histórias reais das comunidades angolanas apoiadas pela MWANA."
            />

            {/* Mobile (< md): clean hairline list directly on canvas */}
            <div className="md:hidden space-y-2">
              <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-y border-slate-200/80 dark:border-slate-800">
                {newsArticles.slice(0, 2).map((article) => (
                  <Link
                    key={article.slug}
                    href={`/noticias/${article.slug}`}
                    className="block py-3.5 space-y-1 transition-colors hover:text-brand"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-brand dark:text-blue-400">{article.category}</span>
                      {" · "}
                      {article.date}
                    </p>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {article.title}
                    </h3>
                  </Link>
                ))}
              </div>
              <Link
                href="/noticias"
                className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-blue-400 hover:underline"
              >
                <span>Ver todas as notícias</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Desktop (>= md): full 3-card grid */}
            <div className="hidden md:grid mt-12 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {newsArticles.map((article) => (
                <NewsCard
                  key={article.slug}
                  title={article.title}
                  summary={article.summary}
                  category={article.category}
                  date={article.date}
                  image={article.image}
                  href={`/noticias/${article.slug}`}
                  desktopOnly
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Parceiros */}
        <section className="py-7 md:py-20 bg-sand-100/70 md:bg-sand-100 dark:bg-slate-900/50 border-t md:border-y border-slate-200/70 dark:border-slate-800/70 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Mobile quiet header row */}
            <div className="md:hidden flex items-center justify-between gap-3 mb-4">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Parceiros institucionais
              </h3>
              <Link
                href="/parceiros"
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand dark:text-blue-400 hover:underline"
              >
                <span>Ver todos</span>
                <ArrowRight size={13} />
              </Link>
            </div>
            {/* Desktop full heading preserved */}
            <div className="hidden md:block max-w-2xl mx-auto text-center mb-10">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand dark:text-blue-400">
                Organizações e Empresas Parceiras
              </h3>
              <h4 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Unidos para maximizar o impacto social em Angola
              </h4>
            </div>
            <PartnerCarousel logos={partnerLogos} />
          </div>
        </section>

        {/* 7. CTA Section (Desktop >= md; mobile already has Doar in header, bottom bar & footer) */}
        <div className="hidden md:block mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CTASection
            eyebrow="Junte-se à nossa missão"
            title="Dê o seu contributo hoje para mudar um futuro."
            description="Com apenas um gesto solidário, pode garantir alimentação escolar, vacinas e protecção contínua para as crianças angolanas que mais necessitam."
            buttonLabel="Fazer Doação"
            buttonHref="/doacoes"
            image="/images/hero-angola.jpg"
          />
        </div>
      </Layout>
    </>
  );
}
