import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const isLeft = align === "left";

  return (
    <div
      className={`${
        isLeft ? "max-w-2xl text-left" : "max-w-3xl mx-auto text-center px-0 md:px-4"
      } mb-6 md:mb-12 ${className}`}
    >
      {eyebrow ? (
        <span className="inline-block text-xs font-semibold md:font-bold md:uppercase md:tracking-[0.2em] text-brand dark:text-blue-400 mb-1.5 md:mb-3">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 md:mt-4 text-slate-600 dark:text-slate-300 text-sm md:text-lg leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
