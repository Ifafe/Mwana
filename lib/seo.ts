import { contactDetails } from "../data/siteData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://mwana.org"
).replace(/\/+$/, "");

export const SITE_NAME = "MWANA Angola";

export const DEFAULT_TITLE =
  "MWANA Angola | Protecção Infantil, Centros de Acolhimento e Impacto Social";

export const DEFAULT_DESCRIPTION =
  "A MWANA Angola é uma organização sem fins lucrativos dedicada à protecção infantil, centros de acolhimento, educação inclusiva, saúde pediátrica e apoio social em Angola. SOS Criança 15015.";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/opt/hero-angola-1200.webp`;

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  breadcrumb: string;
}

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  "/": {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    keywords:
      "MWANA Angola, protecção infantil Angola, centros de acolhimento Luanda, ONG crianças Angola, SOS Criança 15015, educação inclusiva Angola, doações Angola",
    breadcrumb: "Início",
  },
  "/centros": {
    title: "Centros de Acolhimento Infantil em Angola | MWANA Angola",
    description:
      "Encontre centros de acolhimento verificados perto de si em Luanda, Huambo, Benguela, Huíla e Moxico. Contactos directos e linhas SOS 15015 em Angola.",
    keywords:
      "centros de acolhimento Angola, abrigo infantil Luanda, criança perdida Angola, SOS 15015, INAC Angola, protecção infantil",
    breadcrumb: "Centros de Acolhimento",
  },
  "/doacoes": {
    title: "Fazer Doação para Crianças em Angola | MWANA Angola",
    description:
      "Apoie a educação, nutrição e saúde pediátrica de crianças em situação de vulnerabilidade em Angola. Simule o impacto da sua doação na MWANA.",
    keywords:
      "doar Angola, doações crianças Angola, apoiar ONG Angola, apadrinhar criança Angola, MWANA doações",
    breadcrumb: "Doações",
  },
  "/servicos": {
    title: "Serviços de Apoio e Protecção Infantil | MWANA Angola",
    description:
      "Apoio psicossocial, reintegração familiar, acompanhamento escolar e encaminhamento pediátrico prestados pela MWANA em Angola.",
    keywords:
      "serviços apoio infantil Angola, apoio psicossocial crianças, reintegração familiar Angola, saúde pediátrica comunitária",
    breadcrumb: "Serviços",
  },
  "/projetos": {
    title: "Projectos Sociais em Angola | MWANA Angola",
    description:
      "Conheça os projectos activos e concluídos da MWANA em educação, saúde comunitária e protecção infantil nas províncias de Angola.",
    keywords:
      "projectos sociais Angola, educação Huambo, brigadas de saúde Moxico, protecção infantil Luanda, MWANA projectos",
    breadcrumb: "Projectos",
  },
  "/programas": {
    title: "Programas de Educação, Saúde e Nutrição | MWANA Angola",
    description:
      "Programas estruturados da MWANA Angola nas áreas de educação inclusiva, nutrição infantil, cuidados pediátricos e salvaguarda de direitos.",
    keywords:
      "programas sociais Angola, nutrição infantil Angola, educação inclusiva, direitos da criança Angola",
    breadcrumb: "Programas",
  },
  "/noticias": {
    title: "Notícias e Actualizações | MWANA Angola",
    description:
      "Acompanhe as últimas notícias, relatórios de terreno, parcerias institucionais e conquistas da MWANA Angola.",
    keywords:
      "notícias MWANA Angola, actualidades protecção infantil, impacto social Angola",
    breadcrumb: "Notícias",
  },
  "/sobre": {
    title: "Sobre a MWANA Angola | Missão, Visão e Equipa",
    description:
      "Conheça a história, missão, valores, impacto social e equipa da MWANA — organização angolana dedicada à protecção da criança.",
    keywords:
      "sobre MWANA Angola, ONG protecção infantil Luanda, missão visão MWANA",
    breadcrumb: "Sobre",
  },
  "/voluntariado": {
    title: "Voluntariado em Angola | Junte-se à MWANA",
    description:
      "Torne-se voluntário da MWANA Angola em educação, saúde comunitária, logística ou apoio psicossocial. Candidatura online directa.",
    keywords:
      "voluntariado Angola, ser voluntário Luanda, voluntariado ONG crianças Angola",
    breadcrumb: "Voluntariado",
  },
  "/parceiros": {
    title: "Parceiros Institucionais e Empresas | MWANA Angola",
    description:
      "Empresas, instituições e organizações que colaboram com a MWANA no fortalecimento da protecção infantil em Angola.",
    keywords:
      "parceiros MWANA Angola, responsabilidade social empresarial Angola, parcerias ONG",
    breadcrumb: "Parceiros",
  },
  "/transparencia": {
    title: "Transparência e Prestação de Contas | MWANA Angola",
    description:
      "Relatórios anuais, auditorias e alocação de fundos (87% aplicados directamente em programas) da MWANA Angola.",
    keywords:
      "transparência ONG Angola, relatórios anuais MWANA, prestação de contas",
    breadcrumb: "Transparência",
  },
  "/contactos": {
    title: "Contactos e Sede em Luanda | MWANA Angola",
    description:
      "Entre em contacto directo com a sede da MWANA em Luanda por telefone, correio electrónico ou formulário online.",
    keywords:
      "contactos MWANA Angola, telefone MWANA Luanda, sede MWANA",
    breadcrumb: "Contactos",
  },
  "/politica-de-privacidade": {
    title: "Política de Privacidade | MWANA Angola",
    description:
      "Como a MWANA Angola protege os dados pessoais de doadores, voluntários e utilizadores do portal institucional.",
    keywords: "política de privacidade MWANA Angola, protecção de dados",
    breadcrumb: "Política de Privacidade",
  },
  "/termos": {
    title: "Termos de Uso | MWANA Angola",
    description:
      "Condições de utilização do portal institucional e ferramentas digitais da MWANA Angola.",
    keywords: "termos de uso MWANA Angola",
    breadcrumb: "Termos de Uso",
  },
  "/cookies": {
    title: "Política de Cookies | MWANA Angola",
    description:
      "Informação transparente sobre cookies essenciais, Google Analytics e gestão de preferências no portal MWANA Angola.",
    keywords: "política de cookies MWANA Angola, Google Analytics, preferências cookies",
    breadcrumb: "Política de Cookies",
  },
};

export function buildStructuredData(pathname: string, canonicalUrl: string, pageTitle: string) {
  const routeMeta = ROUTE_SEO[pathname];
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Início",
      item: SITE_URL,
    },
  ];

  if (pathname !== "/") {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: routeMeta?.breadcrumb || pageTitle,
      item: canonicalUrl,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "MWANA",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
        },
        description: DEFAULT_DESCRIPTION,
        email: contactDetails.email,
        telephone: contactDetails.phone,
        areaServed: {
          "@type": "Country",
          name: "Angola",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: contactDetails.address,
          addressLocality: "Luanda",
          addressCountry: "AO",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: contactDetails.phone,
            contactType: "customer service",
            areaServed: "AO",
            availableLanguage: ["Portuguese"],
          },
          {
            "@type": "ContactPoint",
            telephone: "15015",
            contactType: "emergency",
            areaServed: "AO",
            availableLanguage: ["Portuguese"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "pt-AO",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
    ],
  };
}
