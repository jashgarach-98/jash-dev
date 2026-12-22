import manifest from "@/lib/portrait-manifest.json";
import { asset } from "@/lib/site";

type Variant = "full" | "headshot" | "square";

/** Written by scripts/build-images.mjs: the widths and aspect ratio of each crop. */
const variants: Record<Variant, { ratio: number; widths: number[] }> = manifest;

function srcSet(variant: Variant, ext: string) {
  return variants[variant].widths
    .map((w) => `${asset(`/assets/portrait/${variant}-${w}.${ext}`)} ${w}w`)
    .join(", ");
}

/**
 * Responsive portrait: AVIF → WebP → JPEG, with explicit dimensions so the
 * layout never shifts. Use `priority` only for the above-the-fold image.
 */
export function Portrait({
  variant,
  sizes,
  alt,
  priority = false,
  className,
}: {
  variant: Variant;
  sizes: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const { widths, ratio } = variants[variant];
  const largest = widths[widths.length - 1];

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(variant, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(variant, "webp")} sizes={sizes} />
      <img
        src={asset(`/assets/portrait/${variant}-${largest}.jpg`)}
        srcSet={srcSet(variant, "jpg")}
        sizes={sizes}
        width={largest}
        height={Math.round(largest * ratio)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
