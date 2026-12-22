import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Post, PostBlock } from "@/lib/posts";
import { asset } from "@/lib/site";

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "heading":
      return <h2 className="h3 pt-6">{block.text}</h2>;
    case "list":
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-accent py-1 pl-5 font-display text-2xl leading-snug tracking-tight md:text-[1.75rem]">
          {block.text}
        </blockquote>
      );
    case "code":
      return (
        <pre
          tabIndex={0}
          aria-label={`${block.language || "Code"} example`}
          className="overflow-x-auto rounded-[3px] border border-border bg-surface p-4 text-sm leading-relaxed md:p-5"
        >
          <code className="font-mono">{block.code}</code>
        </pre>
      );
    case "image":
      return (
        <figure className="py-2">
          <img
            src={asset(block.src)}
            alt={block.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full rounded-[3px] border border-border bg-surface object-cover"
          />
          {block.caption && <figcaption className="label mt-3 normal-case tracking-normal">{block.caption}</figcaption>}
        </figure>
      );
    default:
      return null;
  }
}

export function PostArticle({
  post,
  newer,
  older,
}: {
  post: Post;
  newer?: Pick<Post, "slug" | "title">;
  older?: Pick<Post, "slug" | "title">;
}) {
  return (
    <article className="page pb-20 pt-10 md:pb-28 md:pt-14">
      <Link href="/blog" className="inline-flex items-center gap-2 text-[0.9375rem] text-muted transition-colors duration-200 hover:text-foreground">
        <Icon name="arrow-left" size={16} />
        All writing
      </Link>

      <header className="mt-8 max-w-[52rem] md:mt-10">
        <p className="label">{post.category}</p>
        <h1 className="h2 mt-4">{post.title}</h1>
        <p className="label mt-6">
          <time dateTime={post.date}>{post.publishedLabel}</time>
          <span aria-hidden="true"> · </span>
          {post.readingTime}
        </p>
      </header>

      {post.coverImage && (
        <figure className="mt-10 max-w-[64rem]">
          <img
            src={asset(post.coverImage.src)}
            alt={post.coverImage.alt}
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="aspect-[16/9] w-full rounded-[3px] border border-border bg-surface object-cover"
          />
        </figure>
      )}

      <div className="mt-10 max-w-[42rem] space-y-6 text-[1.0625rem] leading-[1.75] md:mt-14 md:text-lg md:leading-[1.75]">
        {post.blocks.map((block, index) => (
          <Block key={index} block={block} />
        ))}
      </div>

      {post.references && post.references.length > 0 && (
        <section aria-labelledby="references-title" className="mt-14 max-w-[42rem] border-t border-border pt-6">
          <h2 id="references-title" className="label">
            Further reading
          </h2>
          <ul className="mt-4 space-y-2">
            {post.references.map((reference) => (
              <li key={reference.href}>
                <a href={reference.href} target="_blank" rel="noopener noreferrer" className="link">
                  {reference.label}
                  <Icon name="arrow-up-right" size={14} className="arrow ml-1 align-[-1px]" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(newer || older) && (
        <nav aria-label="More articles" className="mt-16 grid gap-px border-y border-border bg-border sm:grid-cols-2">
          {[
            { label: "Newer", post: newer },
            { label: "Older", post: older },
          ].map(({ label, post: adjacent }) => (
            <div key={label} className="bg-background py-6 sm:odd:pr-8 sm:even:pl-8">
              {adjacent && (
                <Link href={`/blog/${adjacent.slug}`} className="group block">
                  <span className="label">{label}</span>
                  <span className="mt-2 block font-display text-xl leading-snug tracking-tight transition-colors duration-200 group-hover:text-accent">
                    {adjacent.title}
                  </span>
                </Link>
              )}
            </div>
          ))}
        </nav>
      )}
    </article>
  );
}

// The admin console imports this as a default export for its live preview.
export default PostArticle;
