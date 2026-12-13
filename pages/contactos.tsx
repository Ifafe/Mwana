import Head from "next/head";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Layout } from "../components/Layout";
import { SectionHeading } from "../components/SectionHeading";
import { AfricanPattern } from "../components/AfricanPattern";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { faqItems, contactDetails } from "../data/siteData";
import { Mail, Phone, MapPin, Clock, Send, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

interface ContactoFormData {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}

export default function Contactos() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showDesktopMap, setShowDesktopMap] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactoFormData>();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setShowDesktopMap(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setShowDesktopMap(e.matches);
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const onSubmit = () => {
    setSubmitted(true);
    reset();
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSubmitted(false), 8000);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const mapsExternalHref =
    "https://www.google.com/maps/search/?api=1&query=Rua+da+Esperanca+121+Ingombota+Luanda+Angola";

  return (
    <>
      <Head>
        <title>Contactos e FAQ | MWANA Angola</title>
        <meta
          name="description"
          content="Fale com a equipa da MWANA em Luanda. Envie dúvidas, sugestões ou pedidos de informação geral e consulte as perguntas frequentes."
        />
      </Head>

      <Layout>
        {/* Mobile (< md): compact editorial header */}
        <section className="md:hidden pt-24 pb-6 bg-background dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Fale Connosco
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Canais directos em Luanda, envio de mensagens e perguntas frequentes.
            </p>
          </div>
        </section>

        {/* Desktop (>= md): full dark photo hero */}
        <section className="hidden md:block relative bg-slate-950 text-white overflow-hidden py-40">
          <div className="absolute inset-0">
            <ResponsiveImage
              src="/images/noticia-dia-crianca.jpg"
              alt="Crianças angolanas sorrindo em actividade comunitária"
              className="h-full w-full object-cover opacity-35"
              sizes="100vw"
              desktopOnly
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/70 to-slate-950/85" />
          </div>

          <AfricanPattern className="text-white" opacity={0.06} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center z-10">
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
              Fale Connosco
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-xl text-slate-200 leading-relaxed font-medium">
              Envie-nos uma mensagem, apresente uma proposta ou conheça os nossos canais de atendimento em Luanda.
            </p>
          </div>
        </section>

        {/* Contact info and Form */}
        <section className="py-8 md:py-24 bg-background dark:bg-slate-950 relative overflow-hidden">
          <AfricanPattern className="text-slate-900 dark:text-white" opacity={0.015} />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid gap-8 md:gap-12 lg:grid-cols-[1fr_1.3fr] items-start">
              {/* Left Column */}
              <div className="space-y-5 md:space-y-8">
                <div className="space-y-2 md:space-y-3">
                  <span className="text-xs font-semibold md:font-bold md:uppercase md:tracking-[0.2em] text-brand dark:text-blue-400">
                    Escritórios
                  </span>
                  <h2 className="text-xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Sede em Luanda
                  </h2>
                  <p className="hidden md:block text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                    A partir de Luanda coordenamos as operações logísticas, a articulação institucional e as brigadas que actuam no Huambo, Moxico, Benguela e Cabinda.
                  </p>
                </div>

                {/* Mobile (< md): compact 4-row hairline contact block without icon boxes */}
                <div className="md:hidden divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-4">
                  <div className="py-3.5 flex items-start gap-3">
                    <MapPin size={16} className="text-brand dark:text-blue-400 flex-shrink-0 mt-0.5" />
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {contactDetails.address}
                    </div>
                  </div>
                  <div className="py-2 flex items-center gap-3">
                    <Phone size={16} className="text-brand dark:text-blue-400 flex-shrink-0" />
                    <a
                      href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}
                      className="min-h-[44px] inline-flex items-center text-sm font-semibold text-brand dark:text-blue-400 hover:underline"
                    >
                      {contactDetails.phone}
                    </a>
                  </div>
                  <div className="py-2 flex items-center gap-3">
                    <Mail size={16} className="text-brand dark:text-blue-400 flex-shrink-0" />
                    <a
                      href={`mailto:${contactDetails.email}`}
                      className="min-h-[44px] inline-flex items-center text-sm font-semibold text-brand dark:text-blue-400 hover:underline"
                    >
                      {contactDetails.email}
                    </a>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <Clock size={16} className="text-brand dark:text-blue-400 flex-shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {contactDetails.hours}
                    </span>
                  </div>
                </div>

                {/* Desktop (>= md): full HQ info card with icon boxes */}
                <div className="hidden md:block rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 space-y-6 shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand-100 dark:bg-slate-800 text-brand dark:text-blue-400 flex-shrink-0 mt-0.5">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Morada</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {contactDetails.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand-100 dark:bg-slate-800 text-brand dark:text-blue-400 flex-shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Telemóvel</p>
                      <a
                        href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}
                        className="text-sm font-bold text-slate-900 dark:text-white hover:text-brand dark:hover:text-blue-400 mt-0.5 block"
                      >
                        {contactDetails.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand-100 dark:bg-slate-800 text-brand dark:text-blue-400 flex-shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Correio Electrónico</p>
                      <a
                        href={`mailto:${contactDetails.email}`}
                        className="text-sm font-bold text-slate-900 dark:text-white hover:text-brand dark:hover:text-blue-400 mt-0.5 block"
                      >
                        {contactDetails.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand-100 dark:bg-slate-800 text-brand dark:text-blue-400 flex-shrink-0 mt-0.5">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Horário de Atendimento</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {contactDetails.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Single <form> DOM node */}
              <div className="rounded-xl md:rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-10 shadow-none md:shadow-card space-y-5 md:space-y-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white">
                    Envie uma Mensagem
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Os seus dados são tratados com confidencialidade e respondidos pelo nosso secretariado em até 48 horas úteis.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-5 md:p-6 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 rounded-xl md:rounded-2xl text-center space-y-2">
                    <p className="font-bold text-base md:text-lg">Mensagem Enviada</p>
                    <p className="text-sm">
                      Obrigado pelo seu contacto. Um membro da nossa equipa responderá com a maior brevidade.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-5">
                    <div className="grid gap-4 md:gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cnt-nome"
                          className="block text-xs font-semibold normal-case tracking-normal md:font-bold md:uppercase md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                        >
                          Nome Completo
                        </label>
                        <input
                          id="cnt-nome"
                          type="text"
                          {...register("nome", { required: "O nome é obrigatório" })}
                          className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                          placeholder="O seu nome"
                        />
                        {errors.nome && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.nome.message}</p>}
                      </div>
                      <div>
                        <label
                          htmlFor="cnt-email"
                          className="block text-xs font-semibold normal-case tracking-normal md:font-bold md:uppercase md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="cnt-email"
                          type="email"
                          {...register("email", {
                            required: "O email é obrigatório",
                            pattern: { value: /^\S+@\S+$/i, message: "Email inválido" },
                          })}
                          className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                          placeholder="exemplo@mail.com"
                        />
                        {errors.email && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cnt-assunto"
                        className="block text-xs font-semibold normal-case tracking-normal md:font-bold md:uppercase md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                      >
                        Assunto
                      </label>
                      <input
                        id="cnt-assunto"
                        type="text"
                        {...register("assunto", { required: "O assunto é obrigatório" })}
                        className="w-full min-h-[44px] rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white"
                        placeholder="Ex: Pedido de informação, parcerias..."
                      />
                      {errors.assunto && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.assunto.message}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="cnt-mensagem"
                        className="block text-xs font-semibold normal-case tracking-normal md:font-bold md:uppercase md:tracking-wider text-slate-600 dark:text-slate-300 md:text-slate-500 md:dark:text-slate-400 mb-1.5 md:mb-2"
                      >
                        Mensagem
                      </label>
                      <textarea
                        id="cnt-mensagem"
                        rows={4}
                        {...register("mensagem", { required: "A mensagem é obrigatória" })}
                        className="w-full rounded-xl bg-sand-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none dark:text-white resize-none"
                        placeholder="Escreva a sua mensagem..."
                      />
                      {errors.mensagem && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.mensagem.message}</p>}
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[44px] inline-flex items-center justify-center rounded-xl md:rounded-full bg-brand text-white font-semibold md:font-bold py-3.5 md:py-4 text-center text-sm md:text-xs md:uppercase md:tracking-wider transition hover:bg-brand-dark shadow-none md:shadow-sm gap-2"
                    >
                      <Send size={14} /> Enviar Mensagem
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Pure CSS FAQ Accordion */}
        <section className="py-10 md:py-24 bg-sand-100/75 dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/70">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Esclarecimentos"
              title="Perguntas Frequentes (FAQ)"
              description="Respostas directas sobre gestão de fundos, mecenato em Angola, províncias de actuação e voluntariado."
            />

            <div className="mt-6 md:mt-14 space-y-3 md:space-y-4">
              {faqItems.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-none md:shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[44px] px-4 py-3.5 md:px-6 md:py-5 text-left font-bold text-slate-900 dark:text-white text-sm md:text-lg flex items-center justify-between gap-4"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp size={18} className="text-brand dark:text-blue-400 flex-shrink-0" />
                      ) : (
                        <ChevronDown size={18} className="text-brand dark:text-blue-400 flex-shrink-0" />
                      )}
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 pt-3 md:px-6 md:pb-6 md:pt-4 text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Map Card: static link card on mobile (0 Maps requests), desktop-only iframe */}
        <section className="py-8 md:py-20 bg-background dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Mobile (< md): static action card */}
            <div className="md:hidden rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-brand dark:text-blue-400">
                  Localização da Sede
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {contactDetails.address}
                </p>
              </div>
              <a
                href={mapsExternalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-brand text-white text-sm font-semibold px-4 py-2.5 transition-colors hover:bg-brand-dark"
              >
                <MapPin size={16} />
                <span>Abrir no Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>

            {/* Desktop (>= md): Google Maps iframe mounted only when viewport >= 768px */}
            <div className="hidden md:block rounded-3xl border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-card aspect-[21/9] w-full min-h-[300px]">
              {showDesktopMap ? (
                <iframe
                  title="Localização Sede MWANA em Luanda"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15764.120786968037!2d13.23000575!3d-8.8155556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f3b0c102a9e5%3A0x7d6f5c5b2e04e9c7!2sLuanda%2C%20Angola!5e0!3m2!1spt!2spt!4v1721323456789!5m2!1spt!2spt"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter grayscale contrast-110 dark:invert dark:opacity-85"
                />
              ) : null}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
