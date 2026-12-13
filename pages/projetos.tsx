import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import { Layout } from "../components/Layout";
import { ProjectCard } from "../components/ProjectCard";
import { AfricanPattern } from "../components/AfricanPattern";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { allProjects } from "../data/siteData";
import { Search, MapPin, ArrowUpRight, Building2 } from "lucide-react";

export default function Projectos() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const categories = useMemo(() => {
    const cats = new Set(allProjects.map((p) => p.category));
    return ["Todos", ...Array.from(cats)];
  }, []);

  const filteredProjects = useMemo(() => {
    return allProjects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "Todos" || project.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <>
      <Head>
        <title>Nossos Projectos | MWANA Angola</title>
        <meta
          name="description"
          content="Conheça as iniciativas da MWANA nas províncias de Angola. Projectos focados em educação escolar, saneamento básico, saúde móvel e protecção da infância."
        />
      </Head>

      <Layout>
        {/* Mobile (< md): compact header */}
        <section className="md:hidden pt-24 pb-6 bg-background dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Nossos Projectos
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Navegue pelas nossas frentes de actuação nas províncias de Angola.
            </p>
          </div>
        </section>

        {/* Desktop (>= md): full dark photo hero */}
        <section className="hidden md:block relative bg-slate-950 text-white overflow-hidden py-40">
          <div className="absolute inset-0">
            <ResponsiveImage
              src="/images/hero-angola.jpg"
              alt="Crianças angolanas a caminho da escola no Huambo"
              className="h-full w-full object-cover opacity-35"
              sizes="100vw"
              desktopOnly
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/70 to-slate-950/85" />
          </div>

          <AfricanPattern className="text-white" opacity={0.06} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center z-10">
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
              Nossos Projectos
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-xl text-slate-200 leading-relaxed font-medium">
              Navegue pelas nossas frentes de actuação no interior e nas capitais de província em Angola.
            </p>
          </div>
        </section>

        {/* Filter and Content section */}
        <section className="py-8 md:py-20 bg-background dark:bg-slate-950 relative overflow-hidden">
          <AfricanPattern className="text-slate-900 dark:text-white" opacity={0.015} />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-stretch md:items-center justify-between pb-6 md:pb-10 border-b border-slate-200/80 dark:border-slate-800">
              {/* Category tabs */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[44px] md:min-h-0 rounded-xl md:rounded-full px-4 py-2 md:px-5 md:py-2.5 text-xs font-semibold md:font-bold md:uppercase md:tracking-wider transition-colors duration-150 ${
                      selectedCategory === category
                        ? "bg-brand text-white md:shadow-sm"
                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand/40 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Search Box */}
              <div className="relative w-full md:w-72">
                <input
                  type="text"
                  aria-label="Pesquisar projectos por província ou tema"
                  placeholder="Pesquisar por província ou tema..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl md:rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 pl-11 pr-4 md:pr-5 py-2.5 md:py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none transition-colors"
                />
                <Search className="absolute left-4 top-3.5 text-slate-400" size={16} />
              </div>
            </div>

            {/* Grid display */}
            <div className="mt-6 md:mt-14">
              {filteredProjects.length === 0 ? (
                <div className="text-center py-12 md:py-20">
                  <p className="text-slate-500 dark:text-slate-400 text-base md:text-lg">
                    Nenhum projecto encontrado para os filtros seleccionados.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("Todos");
                    }}
                    className="mt-4 min-h-[44px] inline-flex items-center text-sm font-bold text-brand dark:text-blue-400 hover:underline"
                  >
                    Limpar filtros
                  </button>
                </div>
              ) : (
                <>
                  {/* Mobile (< md): compact horizontal/condensed hairline cards */}
                  <div className="md:hidden divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900">
                    {filteredProjects.map((project) => (
                      <article key={project.slug} className="p-4 space-y-3">
                        <div className="flex gap-3.5 items-start">
                          <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-sand-100 dark:bg-slate-800">
                            <ResponsiveImage
                              src={project.image}
                              alt={project.title}
                              className="h-full w-full object-cover"
                              sizes="80px"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                              <span className="font-semibold text-brand dark:text-blue-400">
                                {project.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 truncate">
                                <MapPin size={12} className="flex-shrink-0" />
                                {project.location}
                              </span>
                            </div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                              <Link href={`/projetos/${project.slug}`}>{project.title}</Link>
                            </h2>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                              {project.description}
                            </p>
                            {project.sponsor ? (
                              <p className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
                                <Building2 size={11} className="text-slate-400 flex-shrink-0" />
                                <span>
                                  Financiado por{" "}
                                  <strong className="font-semibold text-slate-700 dark:text-slate-200">
                                    {project.sponsor.name}
                                  </strong>
                                </span>
                              </p>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-500 dark:text-slate-400">Financiamento</span>
                              <span className="font-bold text-brand dark:text-blue-400 tabular-nums">
                                {project.percent}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-brand dark:bg-blue-500"
                                style={{ width: `${Math.min(100, Math.max(0, project.percent))}%` }}
                              />
                            </div>
                          </div>
                          <Link
                            href={`/projetos/${project.slug}`}
                            className="min-h-[44px] inline-flex items-center gap-1 text-xs font-semibold text-brand dark:text-blue-400 flex-shrink-0"
                          >
                            <span>Ver</span>
                            <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Desktop (>= md): full ProjectCard grid */}
                  <div className="hidden md:grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {filteredProjects.map((project) => (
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
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
