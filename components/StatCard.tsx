interface StatCardProps {
  value: string;
  label: string;
}

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="rounded-xl md:rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 md:p-7 text-left shadow-none md:shadow-card transition-colors duration-200 hover:border-brand/30">
      <div className="hidden md:block h-1 w-8 rounded-full bg-accent mb-4" />
      <p className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white tabular-nums tracking-tight">
        {value}
      </p>
      <p className="mt-1 md:mt-2 text-xs font-medium md:font-semibold normal-case md:uppercase tracking-normal md:tracking-[0.16em] text-slate-500 dark:text-slate-400">
        {label}
      </p>
    </div>
  );
}
