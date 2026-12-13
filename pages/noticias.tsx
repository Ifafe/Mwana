import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import { Layout } from "../components/Layout";
import { NewsCard } from "../components/NewsCard";
import { AfricanPattern } from "../components/AfricanPattern";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { newsArticles } from "../data/siteData";
import { Search, ArrowRight } from "lucide-react";

export default function Noticias() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const categories = useMemo(() => {
    const cats = new Set(newsArticles.map((n) => n.category));
    return ["Todos", ...Array.from(cats)];
  }, []);

  const filteredArticles = useMemo(() => {
    return newsArticles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "Todos" || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <>
      <Head>
        <title>Notícias &amp; Media | MWANA Angola</title>
        <meta
          name="description"
          content="Fique por dentro das últimas notícias, comunicados de imprensa, acordos institucionais e relatórios de impacto da MWANA em Angola."
        />
      </Head>

      <Layout>
        {/* Mobile (< md): compact editorial header */}
        <section className="md:hidden pt-24 pb-6 bg-background dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Notícias e Histórias
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Reportagens de campo, comunicados institucionais e histórias reais apoiadas pela MWANA.
            </p>
          </div>
        </section>

        {/* Desktop (>= md): full dark photo hero */}
        <section className="hidden md:block relative bg-slate-950 text-white overflow-hidden py-40">
          <div className="absolute inset-0">
            <ResponsiveImage
              src="/images/noticia-dia-crianca.jpg"
              alt="Crianças angolanas em actividades culturais da MWANA"
              className="h-full w-full object-cover opacity-35"
              sizes="100vw"
              desktopOnly
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/70 to-slate-950/85" />
          </div>

          <AfricanPattern className="text-white" opacity={0.06} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center z-10">
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
              Notícias e Histórias
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-xl text-slate-200 leading-relaxed font-medium">
              Acompanhe as reportagens de campo, comunicados institucionais e histórias reais de superação que nascem com o apoio da MWANA.
            </p>
          </div>
        </section>

        {/* Filter and News Feed */}
        <section className="py-8 md:py-20 bg-background dark:bg-slate-950 relative overflow-hidden">
          <AfricanPattern className="text-slate-900 dark:text-white" opacity={0.015} />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-stretch md:items-center justify-between pb-6 md:pb-10 border-b border-slate-200/80 dark:border-slate-800">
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

              <div className="relative w-full md:w-72">
                <input
                  type="text"
                  aria-label="Pesquisar notícias"
                  placeholder="Pesquisar notícias..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl md:rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 pl-11 pr-4 md:pr-5 py-2.5 md:py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none transition-colors"
                />
                <Search className="absolute left-4 top-3.5 text-slate-400" size={16} />
              </div>
            </div>

            <div className="mt-6 md:mt-14">
              {filteredArticles.length === 0 ? (
                <div className="text-center py-12 md:py-20">
                  <p className="text-slate-500 dark:text-slate-400 text-base md:text-lg">
                    Nenhuma notícia encontrada para os critérios seleccionados.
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
                  {/* Mobile (< md): compact hairline article list without large card photos */}
                  <div className="md:hidden divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900">
                    {filteredArticles.map((article) => (
                      <article key={article.slug} className="p-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-brand dark:text-blue-400">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.date}</span>
                        </div>
                        <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                          <Link href={`/noticias/${article.slug}`}>{article.title}</Link>
                        </h2>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                          {article.summary}
                        </p>
                        <Link
                          href={`/noticias/${article.slug}`}
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-brand dark:text-blue-400"
                        >
                          <span>Ler artigo</span>
                          <ArrowRight size={14} />
                        </Link>
                      </article>
                    ))}
                  </div>

                  {/* Desktop (>= md): full NewsCard grid */}
                  <div className="hidden md:grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {filteredArticles.map((article) => (
                      <NewsCard
                        key={article.slug}
                        title={article.title}
                        summary={article.summary}
                        category={article.category}
                        date={article.date}
                        image={article.image}
                        href={`/noticias/${article.slug}`}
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
