import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { navItems } from "../data/siteData";
import {
  Menu,
  X,
  Sun,
  Moon,
  Heart,
  PhoneCall,
  Home,
  MapPin,
  HeartHandshake,
  FolderKanban,
  BookOpen,
} from "lucide-react";

const primaryMobileItems = [
  { label: "Início", href: "/", icon: Home },
  { label: "Centros", href: "/centros", icon: MapPin },
  { label: "Serviços", href: "/servicos", icon: HeartHandshake },
  { label: "Projectos", href: "/projetos", icon: FolderKanban },
  { label: "Programas", href: "/programas", icon: BookOpen },
];

const secondaryMobileItems = [
  { label: "Sobre", href: "/sobre" },
  { label: "Transparência", href: "/transparencia" },
  { label: "Notícias", href: "/noticias" },
  { label: "Voluntariado", href: "/voluntariado" },
  { label: "Parceiros", href: "/parceiros" },
  { label: "Contactos", href: "/contactos" },
];

const bottomTabItems = [
  { label: "Início", href: "/", icon: Home },
  { label: "Centros", href: "/centros", icon: MapPin },
  { label: "Doar", href: "/doacoes", icon: Heart },
  { label: "Serviços", href: "/servicos", icon: HeartHandshake },
];

interface NavbarProps {
  hasMobileHero?: boolean;
}

export function Navbar({ hasMobileHero = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const router = useRouter();

  const desktopNavItems = navItems.filter((item) => item.href !== "/");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const isDark =
      localStorage.getItem("theme") === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [router.asPath]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const solidHeader = scrolled || mobileMenuOpen;
  const mobileSolid = solidHeader || !hasMobileHero;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          solidHeader
            ? "bg-white/95 dark:bg-slate-950/95 shadow-soft border-b border-slate-200/70 dark:border-slate-800/80 md:backdrop-blur-md py-3"
            : hasMobileHero
            ? "bg-gradient-to-b from-slate-950/65 to-transparent py-3 md:py-4"
            : "bg-white/95 dark:bg-slate-950/95 text-slate-900 dark:text-white border-b border-slate-200/70 dark:border-slate-800/80 py-3 md:bg-transparent md:dark:bg-transparent md:bg-gradient-to-b md:from-slate-950/65 md:to-transparent md:text-white md:border-transparent md:dark:border-transparent md:py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-none group"
          >
            <div className="relative h-10 w-10 flex items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-slate-900/5 transition-transform duration-200 group-hover:scale-105">
              <img
                src="/logo-96.webp"
                alt="MWANA Angola"
                width={40}
                height={40}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`text-base font-extrabold tracking-[0.18em] leading-none ${
                  solidHeader
                    ? "text-slate-900 dark:text-white"
                    : hasMobileHero
                    ? "text-white"
                    : "text-slate-900 dark:text-white md:text-white"
                }`}
              >
                MWANA
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.2em] mt-0.5 ${
                  solidHeader
                    ? "text-slate-500 dark:text-slate-400"
                    : hasMobileHero
                    ? "text-white/75"
                    : "text-slate-500 dark:text-slate-400 md:text-white/75 md:dark:text-white/75"
                }`}
              >
                Angola
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold">
            {desktopNavItems.map((item) => {
              const isActive =
                router.pathname === item.href ||
                (item.href !== "/" && router.pathname.startsWith(item.href + "/"));
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive
                      ? solidHeader
                        ? "text-brand dark:text-blue-400"
                        : "text-accent"
                      : solidHeader
                      ? "text-slate-600 dark:text-slate-300 hover:text-brand dark:hover:text-blue-400"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                        solidHeader ? "bg-brand dark:bg-blue-400" : "bg-accent"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleDarkMode}
              className={`hidden md:inline-flex rounded-full p-2.5 transition-colors ${
                solidHeader
                  ? "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  : hasMobileHero
                  ? "text-white/90 hover:bg-white/15"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 md:text-white/90 md:dark:text-white/90 md:hover:bg-white/15 md:dark:hover:bg-white/15"
              }`}
              aria-label={darkMode ? "Activar modo claro" : "Activar modo escuro"}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              href="/doacoes"
              className={`sm:hidden inline-flex items-center justify-center rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                mobileSolid
                  ? "bg-brand text-white hover:bg-brand-dark"
                  : "bg-accent text-slate-950 hover:bg-yellow-400"
              }`}
            >
              Doar
            </Link>

            <Link
              href="/doacoes"
              className={`hidden sm:inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                solidHeader
                  ? "bg-brand text-white hover:bg-brand-dark shadow-sm"
                  : hasMobileHero
                  ? "bg-accent text-slate-950 hover:bg-yellow-400 shadow-md"
                  : "bg-brand text-white hover:bg-brand-dark shadow-sm md:bg-accent md:text-slate-950 md:hover:bg-yellow-400 md:shadow-md"
              }`}
            >
              <Heart size={13} className="fill-current" />
              Doar
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`lg:hidden rounded-full p-2 transition-colors ${
                solidHeader
                  ? "text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                  : hasMobileHero
                  ? "text-white hover:bg-white/15"
                  : "text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 md:text-white md:dark:text-white md:hover:bg-white/15 md:dark:hover:bg-white/15"
              }`}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet drawer menu rendered outside <header> */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[64px] bottom-[calc(3.75rem+env(safe-area-inset-bottom))] md:bottom-0 z-40 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800 overflow-y-auto px-5 py-4">
          <div className="flex flex-col gap-4 max-w-md mx-auto">
            {/* Quick 1-tap row */}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="tel:15015"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-terracotta/40 bg-red-50/60 dark:bg-red-950/30 px-3 py-2.5 text-xs font-semibold text-terracotta dark:text-red-400"
              >
                <PhoneCall size={15} />
                SOS 15015
              </a>
              <Link
                href="/doacoes"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
              >
                <Heart size={14} className="fill-current" />
                Doar
              </Link>
            </div>

            {/* Primary destinations with subtle icons */}
            <nav aria-label="Menu principal móvel">
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mb-1">
                Principais
              </p>
              <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800/80">
                {primaryMobileItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    router.pathname === item.href ||
                    (item.href !== "/" && router.pathname.startsWith(item.href + "/"));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`min-h-[44px] py-2 flex items-center justify-between text-[15px] font-semibold transition-colors ${
                        isActive
                          ? "text-brand dark:text-blue-400"
                          : "text-slate-800 dark:text-slate-200 hover:text-brand"
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon
                          size={17}
                          className={
                            isActive
                              ? "text-brand dark:text-blue-400"
                              : "text-slate-400 dark:text-slate-500"
                          }
                        />
                        {item.label}
                      </span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-brand dark:bg-blue-400"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Secondary links in compact 2-col grid (fits without scrolling) */}
            <div className="border-t border-slate-100 dark:border-slate-800/80 pt-3">
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mb-1.5">
                Institucional
              </p>
              <nav aria-label="Mais páginas" className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                {secondaryMobileItems.map((item) => {
                  const isActive =
                    router.pathname === item.href ||
                    router.pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`min-h-[40px] flex items-center text-sm font-medium transition-colors ${
                        isActive
                          ? "text-brand dark:text-blue-400 font-semibold"
                          : "text-slate-600 dark:text-slate-400 hover:text-brand"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Theme toggle inside mobile drawer */}
            <div className="md:hidden border-t border-slate-100 dark:border-slate-800/80 pt-3">
              <button
                type="button"
                onClick={toggleDarkMode}
                className="w-full min-h-[44px] flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  {darkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-slate-500" />}
                  {darkMode ? "Mudar para modo claro" : "Mudar para modo escuro"}
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  {darkMode ? "Escuro" : "Claro"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile fixed Bottom Tab Bar (< md only) */}
      <nav
        aria-label="Navegação rápida mobile"
        className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-white/95 dark:bg-slate-950/95 border-t border-slate-200/80 dark:border-slate-800 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-[60px]">
          {bottomTabItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              !mobileMenuOpen &&
              (router.pathname === item.href ||
                (item.href !== "/" && router.pathname.startsWith(item.href + "/")));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "text-brand dark:text-blue-400 font-semibold"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {isActive && (
                  <span
                    className="absolute top-0 inset-x-3 h-0.5 rounded-b-full bg-brand dark:bg-blue-400"
                    aria-hidden="true"
                  />
                )}
                <Icon size={19} strokeWidth={isActive ? 2.25 : 1.8} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
            className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
              mobileMenuOpen
                ? "text-brand dark:text-blue-400 font-semibold"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {mobileMenuOpen && (
              <span
                className="absolute top-0 inset-x-3 h-0.5 rounded-b-full bg-brand dark:bg-blue-400"
                aria-hidden="true"
              />
            )}
            {mobileMenuOpen ? <X size={19} strokeWidth={2.25} /> : <Menu size={19} strokeWidth={1.8} />}
            <span>{mobileMenuOpen ? "Fechar" : "Menu"}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
