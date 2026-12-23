import mark from "@/lib/logo-mark.json";

/**
 * The logo mark: the Fraunces J with the accent full stop, on a tile.
 * Same artwork as the favicon (scripts/build-brand-assets.mjs). The tile takes
 * the foreground color, so it is ink on paper in light mode and flips in dark.
 * Decorative by default — pass `title` when it stands alone.
 */
export function Logo({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      <rect width="64" height="64" rx="14" className="fill-foreground" />
      <path d={mark.j} className="fill-background" />
      <circle {...mark.dot} className="fill-[#ff8a61] dark:fill-[#b53814]" />
    </svg>
  );
}
