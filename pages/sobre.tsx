import Head from "next/head";
import { Layout } from "../components/Layout";
import { SectionBlock } from "../components/SectionBlock";
import { CTASection } from "../components/CTASection";
import { SectionHeading } from "../components/SectionHeading";
import { AfricanPattern } from "../components/AfricanPattern";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { teamMembers } from "../data/siteData";

export default function Sobre() {
  const blocks = [
    {
      id: "historia",
      title: "Nossa História",
      badge: "História",
      mobileSummary:
        "Nascida em Luanda, a MWANA cresceu do reforço escolar comunitário para soluções estruturais em cinco províncias angolanas.",
      description:
        "Fundada em Luanda, a MWANA nasceu da indignação diante da vulnerabilidade social enfrentada por milhares de crianças em Angola. Iniciámos as nossas actividades com reforço escolar em quintais comunitários e, ao longo dos anos, expandimos a nossa actuação para o Huambo, Moxico, Benguela e Cabinda, estruturando soluções duradouras focadas em infra-estrutura, saúde e educação.",
      image: "/images/hero-angola.jpg",
      reverse: false,
    },
    {
      id: "missao",
      title: "Proteger e capacitar a infância angolana",
      badge: "Missão",
      mobileSummary:
        "Combater a vulnerabilidade infantil com educação inclusiva, cuidados pediátricos, segurança alimentar e salvaguarda dos direitos da criança.",
      description:
        "A nossa missão é combater a vulnerabilidade social infantil através do fornecimento de educação inclusiva de qualidade, cuidados pediátricos básicos, segurança alimentar e salvaguarda integral dos direitos da criança, fortalecendo a autonomia das famílias e comunidades.",
      image: "/images/sobre-educacao-huambo.jpg",
      reverse: true,
    },
    {
      id: "visao",
      title: "Uma Angola onde cada criança floresça",
      badge: "Visão",
      mobileSummary:
        "Ser referência em desenvolvimento social infantil sustentável em Angola, pautada pela transparência de contas e impacto comunitário.",
      description:
        "Ser uma referência nacional e internacional de desenvolvimento social sustentável focado na infância em Angola, reconhecida pela transparência rigorosa de contas, excelência metodológica e impacto comunitário de longo prazo.",
      image: "/images/projeto-protecao-luanda.jpg",
      reverse: false,
    },
    {
      id: "valores",
      title: "Os pilares do nosso trabalho diário",
      badge: "Valores",
      mobileSummary:
        "Transparência aberta, empatia com as famílias, dignidade infantil, cooperação local e tolerância zero à exploração de menores.",
      description:
        "Transparência total com prestação de contas aberta, empatia activa junto das famílias, dignidade infantil, cooperação com líderes locais e resiliência. Não toleramos nenhuma forma de discriminação ou exploração de menores.",
      image: "/images/comunidade-voluntariado.jpg",
      reverse: true,
    },
    {
      id: "objectivos",
      title: "Focos estratégicos de intervenção",
      badge: "Objectivos",
      mobileSummary:
        "Reduzir o analfabetismo rural, combater a desnutrição infantil, garantir salvaguarda nos centros e capacitar famílias.",
      description:
        "Reduzir o analfabetismo funcional nas comunidades rurais, erradicar a desnutrição severa na primeira infância, garantir que 100% dos centros parceiros cumpram políticas rigorosas de salvaguarda e capacitar as famílias em actividades produtivas autossuficientes.",
      image: "/images/projeto-saude-moxico.jpg",
      reverse: false,
    },
    {
      id: "impacto",
      title: "Resultados mensuráveis no terreno",
      badge: "Impacto",
      mobileSummary:
        "-40% de abandono escolar no Huambo, -25% de desnutrição no Moxico e água potável solar para 2.000 alunos em Benguela.",
      description:
        "Desde o início das nossas operações, reduzimos o abandono escolar em 40% nas escolas rurais apoiadas no Huambo. As brigadas de saúde registaram uma quebra de 25% na desnutrição comunitária no Moxico e assegurámos água potável solar estável para mais de 2.000 alunos em Benguela.",
      image: "/images/projeto-agua-benguela.jpg",
      reverse: true,
    },
  ];

  return (
    <>
      <Head>
        <title>Quem Somos | MWANA Angola</title>
        <meta
          name="description"
          content="Conheça a história, missão, visão, valores e a equipa por trás da MWANA, a organização angolana dedicada à protecção e educação da infância."
        />
      </Head>

      <Layout>
        {/* Mobile (< md): compact editorial header */}
        <section className="md:hidden pt-24 pb-6 bg-background dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Quem Somos
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Conheça o nosso compromisso com a infância angolana, as metas e os valores de transparência da MWANA.
            </p>
          </div>
        </section>

        {/* Desktop (>= md): full dark photo hero */}
        <section className="hidden md:block relative bg-slate-950 text-white overflow-hidden py-40">
          <div className="absolute inset-0">
            <ResponsiveImage
              src="/images/sobre-educacao-huambo.jpg"
              alt="Crianças angolanas na escola no Huambo"
              className="h-full w-full object-cover opacity-35"
              sizes="100vw"
              desktopOnly
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/70 to-slate-950/85" />
          </div>

          <AfricanPattern className="text-white" opacity={0.06} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center z-10">
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
              Quem Somos
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-xl text-slate-200 leading-relaxed font-medium">
              Conheça o nosso compromisso com a infância angolana, as metas que nos movem e os valores de transparência que pautam o nosso impacto social.
            </p>
          </div>
        </section>

        {/* Alternating Blocks (single #id per pillar) */}
        <section className="py-6 md:py-24 bg-background dark:bg-slate-950 relative overflow-hidden">
          <AfricanPattern className="text-slate-900 dark:text-white" opacity={0.02} />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 md:space-y-8 relative z-10">
            {blocks.map((block) => (
              <SectionBlock
                key={block.id}
                id={block.id}
                title={block.title}
                description={block.description}
                mobileSummary={block.mobileSummary}
                image={block.image}
                badge={block.badge}
                reverse={block.reverse}
              />
            ))}
          </div>
        </section>

        {/* Equipa Section */}
        <section
          id="equipa"
          className="scroll-mt-20 md:scroll-mt-24 py-10 md:py-24 bg-sand-100/75 dark:bg-slate-900/50 border-t border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Liderança"
              title="A Nossa Equipa"
              description="Profissionais angolanos experientes no terreno e na gestão institucional, dedicados ao desenvolvimento e salvaguarda das nossas comunidades."
            />

            {/* Mobile (< md): compact 4-row hairline list */}
            <div className="md:hidden mt-6 divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-4">
              {teamMembers.map((member) => (
                <div key={member.name} className="py-4 flex items-start gap-3.5">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand text-white text-xs font-bold">
                    {member.initials}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-brand dark:text-blue-400">
                      {member.role}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop (>= md): full 4-col card grid */}
            <div className="hidden md:grid mt-12 gap-7 md:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-card text-center space-y-4 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-white text-lg font-extrabold tracking-wider shadow-sm">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-brand dark:text-blue-400 font-bold mt-1">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CTASection
            eyebrow="Apoie as nossas acções"
            title="Deseja apoiar a nossa equipa e os nossos projectos?"
            description="Tornando-se doador ou voluntário, ajuda-nos a garantir que mais comunidades em Angola saiam da vulnerabilidade extrema."
            buttonLabel="Fazer Doação"
            buttonHref="/doacoes"
            image="/images/noticia-dia-crianca.jpg"
          />
        </div>
      </Layout>
    </>
  );
}
