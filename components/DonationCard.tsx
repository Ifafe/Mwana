import Link from "next/link";

interface DonationCardProps {
  title: string;
  price: string;
  description: string;
  href: string;
  featured?: boolean;
}

export function DonationCard({ title, price, description, href, featured }: DonationCardProps) {
  return (
    <div
      className={`flex flex-col rounded-xl md:rounded-2xl border p-5 md:p-8 shadow-none md:shadow-card transition-all duration-200 md:hover:-translate-y-1 md:hover:shadow-xl ${
        featured
          ? "border-brand/50 bg-brand/[0.03] dark:bg-brand/10 ring-1 ring-brand/20"
          : "border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900"
      }`}
    >
      <div className="flex-grow">
        <p className="text-xs md:text-sm font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-[0.16em] text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <p className="mt-2 md:mt-3 text-2xl md:text-3xl font-extrabold text-brand dark:text-blue-400 tracking-tight tabular-nums">
          {price}
        </p>
        <p className="mt-3 md:mt-4 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
          {description}
        </p>
      </div>
      <Link
        href={href}
        className="mt-6 md:mt-8 min-h-[44px] md:min-h-0 inline-flex w-full items-center justify-center rounded-xl md:rounded-full bg-brand text-white py-3 md:py-3.5 text-center text-sm md:text-xs font-semibold md:font-bold normal-case md:uppercase tracking-normal md:tracking-wider transition hover:bg-brand-dark md:shadow-sm"
      >
        Doar agora
      </Link>
    </div>
  );
}
