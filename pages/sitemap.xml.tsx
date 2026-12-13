import type { GetServerSideProps } from "next";
import { allProjects, newsArticles } from "../data/siteData";
import { SITE_URL } from "../lib/seo";

const STATIC_ROUTES: Array<{ path: string; priority: string; changefreq: string }> = [
  { path: "/", priority: "1.0", changefreq: "daily" },
  { path: "/centros", priority: "0.95", changefreq: "weekly" },
  { path: "/doacoes", priority: "0.9", changefreq: "weekly" },
  { path: "/servicos", priority: "0.85", changefreq: "monthly" },
  { path: "/projetos", priority: "0.9", changefreq: "weekly" },
  { path: "/programas", priority: "0.85", changefreq: "monthly" },
  { path: "/noticias", priority: "0.85", changefreq: "weekly" },
  { path: "/sobre", priority: "0.8", changefreq: "monthly" },
  { path: "/voluntariado", priority: "0.8", changefreq: "monthly" },
  { path: "/parceiros", priority: "0.75", changefreq: "monthly" },
  { path: "/transparencia", priority: "0.8", changefreq: "monthly" },
  { path: "/contactos", priority: "0.8", changefreq: "monthly" },
  { path: "/politica-de-privacidade", priority: "0.3", changefreq: "yearly" },
  { path: "/termos", priority: "0.3", changefreq: "yearly" },
  { path: "/cookies", priority: "0.3", changefreq: "yearly" },
];

function generateSitemapXml() {
  const lastmod = new Date().toISOString().split("T")[0];

  const urls = [
    ...STATIC_ROUTES.map(
      (r) => `  <url>
    <loc>${SITE_URL}${r.path === "/" ? "" : r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    ),
    ...allProjects.map(
      (project) => `  <url>
    <loc>${SITE_URL}/projetos/${project.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
    ),
    ...newsArticles.map(
      (article) => `  <url>
    <loc>${SITE_URL}/noticias/${article.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>`
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const xml = generateSitemapXml();
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=43200");
  res.write(xml);
  res.end();

  return { props: {} };
};

export default function SitemapXml() {
  return null;
}
