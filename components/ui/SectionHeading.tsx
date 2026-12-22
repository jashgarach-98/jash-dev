import type { ReactNode } from "react";

/**
 * Section opener: a numbered mono label in the margin column and a serif
 * headline beside it. Keeps every section on the same 12-column rhythm.
 */
export function SectionHeading({
  id,
  index,
  label,
  title,
  children,
}: {
  /** id for the <h2>, referenced by the section's aria-labelledby. */
  id: string;
  index: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="reveal grid gap-x-8 gap-y-4 md:grid-cols-12">
      <p className="label md:col-span-3 md:pt-3">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true"> — </span>
        {label}
      </p>
      <div className="md:col-span-9">
        <h2 id={id} className="h2 max-w-[20ch]">{title}</h2>
        {children && <div className="lead mt-5 max-w-[58ch]">{children}</div>}
      </div>
    </header>
  );
}
