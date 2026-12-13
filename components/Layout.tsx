import Head from "next/head";
import { useRouter } from "next/router";
import { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  ROUTE_SEO,
  SITE_NAME,
  SITE_URL,
  buildStructuredData,
} from "../lib/seo";

export interface LayoutProps {
  children: ReactNode;
  hasMobileHero?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: string;
}

export function Layout({
  children,
  hasMobileHero = false,
  seoTitle,
  seoDescription,
  seoImage,
}: LayoutProps) {
  const router = useRouter();
  const cleanPath = (router.asPath || "/").split(/[?#]/)[0] || "/";
  const routeMeta = ROUTE_SEO[router.pathname] || ROUTE_SEO[cleanPath];

  const resolvedTitle = seoTitle || routeMeta?.title || DEFAULT_TITLE;
  const resolvedDescription =
    seoDescription || routeMeta?.description || DEFAULT_DESCRIPTION;
  const resolvedKeywords = routeMeta?.keywords || ROUTE_SEO["/"].keywords;
  const resolvedImage = seoImage
    ? seoImage.startsWith("http")
      ? seoImage
      : `${SITE_URL}${seoImage}`
    : DEFAULT_OG_IMAGE;
  const canonicalUrl = `${SITE_URL}${cleanPath === "/" ? "" : cleanPath}`;
  const structuredData = buildStructuredData(
    router.pathname,
    canonicalUrl,
    resolvedTitle
  );

  return (
    <>
      <Head>
        <link rel="icon" href="/favicon-32.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0052B4" />

        {/* Core SEO */}
        <meta
          key="robots"
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <link key="canonical" rel="canonical" href={canonicalUrl} />
        <meta key="description" name="description" content={resolvedDescription} />
        <meta key="keywords" name="keywords" content={resolvedKeywords} />

        {/* Open Graph (pt_AO) */}
        <meta key="og:site_name" property="og:site_name" content={SITE_NAME} />
        <meta key="og:locale" property="og:locale" content="pt_AO" />
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:url" property="og:url" content={canonicalUrl} />
        <meta key="og:title" property="og:title" content={resolvedTitle} />
        <meta
          key="og:description"
          property="og:description"
          content={resolvedDescription}
        />
        <meta key="og:image" property="og:image" content={resolvedImage} />

        {/* Twitter / X Card */}
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:title" name="twitter:title" content={resolvedTitle} />
        <meta
          key="twitter:description"
          name="twitter:description"
          content={resolvedDescription}
        />
        <meta key="twitter:image" name="twitter:image" content={resolvedImage} />

        {/* JSON-LD Structured Data (NGO + WebSite + BreadcrumbList) */}
        <script
          key="jsonld-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <div className="min-h-screen flex flex-col bg-background text-slate-900 dark:text-slate-100 transition-colors duration-300 pb-[calc(3.75rem+env(safe-area-inset-bottom))] md:pb-0">
        <Navbar hasMobileHero={hasMobileHero} />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </>
  );
}
