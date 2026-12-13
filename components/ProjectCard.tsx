import Link from "next/link";
import { MapPin, ArrowUpRight, Building2 } from "lucide-react";
import { ResponsiveImage } from "./ResponsiveImage";
import type { ProjectSponsor } from "../data/siteData";

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  href: string;
  location?: string;
  percent?: number;
  sponsor?: ProjectSponsor;
  desktopOnly?: boolean;
}

export function ProjectCard({
  title,
  description,
  category,
  image,
  href,
  location,
  percent,
  sponsor,
  desktopOnly = false,
}: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-none md:shadow-card transition-all duration-300 md:hover:-translate-y-1 hover:border-brand/30 md:hover:shadow-xl">
      <div className="relative h-44 md:h-60 overflow-hidden bg-sand-100 dark:bg-slate-800">
        <ResponsiveImage
          src={image}
          alt={title}
          sizes="(max-width: 768px) 100vw, 33vw"
          desktopOnly={desktopOnly}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 md:top-4 md:left-4">
          <span className="inline-flex rounded-full bg-brand/95 md:backdrop-blur-sm px-2.5 py-0.5 md:px-3 md:py-1 text-[11px] font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider text-white md:shadow-sm">
            {category}
          </span>
        </div>
        {location ? (
          <div className="absolute bottom-3 left-3 md:bottom-3.5 md:left-4 flex items-center gap-1.5 text-xs font-semibold text-white/95 drop-shadow-sm">
            <MapPin size={13} className="text-accent flex-shrink-0" />
            <span>{location}</span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-grow flex-col justify-between p-4 md:p-7 space-y-4 md:space-y-5">
        <div className="space-y-2 md:space-y-3">
          <h3 className="text-base md:text-xl font-bold text-slate-900 dark:text-white leading-snug group-hover:text-brand dark:group-hover:text-blue-400 transition-colors">
            <Link href={href}>{title}</Link>
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-2 md:line-clamp-3">
            {description}
          </p>
        </div>

        <div className="space-y-3 md:space-y-4 pt-1">
          {typeof percent === "number" ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-500 dark:text-slate-400">Financiamento</span>
                <span className="text-brand dark:text-blue-400 tabular-nums">{percent}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand dark:bg-blue-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
                />
              </div>
            </div>
          ) : null}

          {sponsor ? (
            <div className="flex items-center gap-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
              {sponsor.logo ? (
                <img
                  src={sponsor.logo}
                  alt={sponsor.name}
                  width={24}
                  height={24}
                  loading="lazy"
                  className="h-6 w-6 rounded object-contain bg-white p-0.5 border border-slate-200 dark:border-slate-700 flex-shrink-0"
                />
              ) : (
                <span
                  className="inline-flex h-6 min-w-[24px] px-1.5 items-center justify-center rounded border border-slate-200 dark:border-slate-700 bg-sand-50 dark:bg-slate-800 text-[10px] font-bold tracking-tight text-slate-700 dark:text-slate-200 flex-shrink-0"
                  aria-hidden="true"
                >
                  {sponsor.shortMark || <Building2 size={12} />}
                </span>
              )}
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Financiado por{" "}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  {sponsor.name}
                </strong>
              </p>
            </div>
          ) : null}

          <Link
            href={href}
            className="min-h-[44px] md:min-h-0 inline-flex items-center gap-1.5 text-sm font-bold text-brand dark:text-blue-400 hover:text-brand-dark transition-colors"
          >
            <span>Ver projecto</span>
            <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
