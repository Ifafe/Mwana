import Link from "next/link";
import { AfricanPattern } from "./AfricanPattern";
import { ResponsiveImage } from "./ResponsiveImage";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  image: string;
}

export function CTASection({ eyebrow, title, description, buttonLabel, buttonHref, image }: CTASectionProps) {
  return (
    <section className="my-8 md:my-16">
      {/* Mobile (< md): clean, modest, flat high-contrast banner */}
      <div className="md:hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="space-y-2">
          <span className="inline-block text-xs font-semibold text-brand dark:text-blue-400">
            {eyebrow}
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white leading-snug tracking-tight">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2">
            {description}
          </p>
        </div>
        <Link
          href={buttonHref}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-brand text-white font-semibold px-5 py-3 text-sm transition-colors hover:bg-brand-dark"
        >
          <span>{buttonLabel}</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Desktop (>= md): full dark card with background photo & pattern */}
      <div className="hidden md:block relative overflow-hidden rounded-3xl bg-slate-950 text-white shadow-xl">
        <div className="absolute inset-0">
          <ResponsiveImage
            src={image}
            alt={title}
            className="h-full w-full object-cover opacity-35"
            sizes="100vw"
            desktopOnly
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/60" />
        </div>

        <AfricanPattern className="text-white" opacity={0.07} />

        <div className="relative mx-auto max-w-7xl px-7 py-14 sm:py-20 sm:px-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between z-10">
          <div className="max-w-2xl space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
              {title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-300">
              {description}
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              href={buttonHref}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-accent text-slate-950 font-bold px-8 py-4 text-sm uppercase tracking-wider transition-all duration-200 hover:bg-yellow-400 hover:-translate-y-0.5 shadow-lg shadow-accent/20"
            >
              <span>{buttonLabel}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
