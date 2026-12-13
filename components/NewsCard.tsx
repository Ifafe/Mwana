import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "./ResponsiveImage";

interface NewsCardProps {
  title: string;
  summary: string;
  category: string;
  date: string;
  image: string;
  href: string;
  desktopOnly?: boolean;
}

export function NewsCard({ title, summary, category, date, image, href, desktopOnly = false }: NewsCardProps) {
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
        <div className="absolute top-3 left-3 md:top-4 md:left-4">
          <span className="inline-flex rounded-full bg-accent text-slate-950 px-2.5 py-0.5 md:px-3 md:py-1 text-[11px] font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider md:shadow-sm">
            {category}
          </span>
        </div>
      </div>
      <div className="flex flex-grow flex-col justify-between p-4 md:p-7 space-y-3 md:space-y-4">
        <div className="space-y-2 md:space-y-3">
          <span className="block text-xs font-medium md:font-semibold normal-case md:uppercase tracking-normal md:tracking-[0.14em] text-slate-500 dark:text-slate-400 md:text-slate-400 md:dark:text-slate-500">
            {date}
          </span>
          <h3 className="text-base md:text-xl font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-brand dark:group-hover:text-blue-400 transition-colors">
            <Link href={href}>{title}</Link>
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-2 md:line-clamp-3">
            {summary}
          </p>
        </div>
        <div className="pt-1">
          <Link
            href={href}
            className="min-h-[44px] md:min-h-0 inline-flex items-center gap-1.5 text-sm font-bold text-brand dark:text-blue-400 hover:text-brand-dark transition-colors"
          >
            <span>Ler artigo</span>
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
