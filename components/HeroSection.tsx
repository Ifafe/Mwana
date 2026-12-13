import Link from "next/link";
import { ResponsiveImage } from "./ResponsiveImage";

interface HeroSectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  stats?: Array<{ value: string; label: string }>;
}

export function HeroSection({
  eyebrow,
  title,
  description,
  image,
  primaryCta,
  secondaryCta,
  stats,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <ResponsiveImage
          src={image}
          alt={title}
          className="h-full w-full object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-slate-950/60 md:backdrop-blur-sm" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs md:text-sm font-semibold md:uppercase md:tracking-[0.35em] text-slate-100 shadow-sm shadow-slate-900/20">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 md:mt-6 text-base leading-relaxed text-slate-200 md:text-xl md:leading-8">
            {description}
          </p>
          <div className="mt-8 md:mt-10 flex flex-col gap-3 md:gap-4 sm:flex-row">
            <Link
              href={primaryCta.href}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl md:rounded-full bg-brand px-6 md:px-8 py-3 md:py-4 text-sm font-semibold text-white shadow-none md:shadow-soft transition-colors hover:bg-brand/90"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl md:rounded-full border border-white/30 bg-white/10 px-6 md:px-8 py-3 md:py-4 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/15"
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>

          {stats ? (
            <div className="mt-10 md:mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl md:rounded-[2rem] border border-white/10 bg-white/10 p-5 md:p-6 md:backdrop-blur-xl"
                >
                  <p className="text-2xl md:text-3xl font-semibold text-white tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-2 md:mt-3 text-sm text-slate-200">{stat.label}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
