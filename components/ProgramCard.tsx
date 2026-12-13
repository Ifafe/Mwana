interface ProgramCardProps {
  title: string;
  description: string;
}

export function ProgramCard({ title, description }: ProgramCardProps) {
  return (
    <div className="rounded-xl md:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-8 shadow-none md:shadow-card transition-all duration-200 md:hover:-translate-y-1 md:hover:shadow-xl">
      <h3 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 md:mt-4 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
        {description}
      </p>
    </div>
  );
}
