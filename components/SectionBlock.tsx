import { ResponsiveImage } from "./ResponsiveImage";

interface SectionBlockProps {
  id?: string;
  title: string;
  description: string;
  mobileSummary?: string;
  image: string;
  reverse?: boolean;
  badge?: string;
}

export function SectionBlock({
  id,
  title,
  description,
  mobileSummary,
  image,
  reverse,
  badge,
}: SectionBlockProps) {
  return (
    <section
      id={id}
      className="scroll-mt-20 md:scroll-mt-28 py-5 md:py-16 border-b border-slate-200/80 dark:border-slate-800 md:border-b-0 last:border-b-0"
    >
      {/* Mobile (< md): clean concise hairline summary, 0 image bytes */}
      <div className="md:hidden space-y-1.5">
        {badge ? (
          <span className="inline-block text-xs font-semibold text-brand dark:text-blue-400">
            {badge}
          </span>
        ) : null}
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
          {title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {mobileSummary || description}
        </p>
      </div>

      {/* Desktop (>= md): full alternating 2-column visual block */}
      <div
        className={`hidden md:grid gap-10 lg:gap-16 lg:grid-cols-2 items-center ${
          reverse ? "lg:grid-flow-dense" : ""
        }`}
      >
        {/* Image column */}
        <div
          className={`${
            reverse ? "lg:col-start-2" : ""
          } relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sand-100 dark:bg-slate-800 shadow-card ring-1 ring-slate-900/5 dark:ring-white/10`}
        >
          <ResponsiveImage
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            sizes="(min-width: 1024px) 45vw, 90vw"
            desktopOnly
          />
        </div>

        {/* Content column */}
        <div className="flex flex-col justify-center space-y-5">
          {badge ? (
            <div>
              <span className="inline-flex rounded-full bg-brand/10 dark:bg-brand/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand dark:text-blue-400">
                {badge}
              </span>
            </div>
          ) : null}
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white md:text-4xl tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
