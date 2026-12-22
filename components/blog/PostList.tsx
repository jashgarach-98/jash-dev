"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { PostSummary } from "@/lib/posts";

const topics = [
  { id: "all", label: "All", match: [] as string[] },
  { id: "android", label: "Android", match: ["android", "kotlin", "compose"] },
  { id: "flutter", label: "Flutter", match: ["flutter", "dart"] },
  { id: "architecture", label: "Architecture", match: ["architecture", "modular", "state management", "clean"] },
  { id: "performance", label: "Performance", match: ["performance", "benchmark", "profiling", "memory", "frame"] },
  { id: "testing", label: "Testing & CI", match: ["test", "ci/cd", "maestro", "regression"] },
  { id: "hardware", label: "Hardware & POS", match: ["pos", "kiosk", "bluetooth", "ble", "printer", "camera"] },
] as const;

type TopicId = (typeof topics)[number]["id"];

const shortDate = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function PostList({ posts }: { posts: PostSummary[] }) {
  const [topic, setTopic] = useState<TopicId>("all");
  const [query, setQuery] = useState("");

  const indexed = useMemo(
    () =>
      posts.map((post) => ({
        post,
        text: `${post.title} ${post.description} ${post.category} ${post.tags.join(" ")}`.toLowerCase(),
      })),
    [posts],
  );

  const visible = useMemo(() => {
    const words = topics.find((item) => item.id === topic)?.match ?? [];
    const needle = query.trim().toLowerCase();
    return indexed
      .filter(({ text }) => words.length === 0 || words.some((word) => text.includes(word)))
      .filter(({ text }) => !needle || text.includes(needle))
      .map(({ post }) => post);
  }, [indexed, topic, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-2" aria-label="Filter by topic">
          {topics.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setTopic(item.id)}
                aria-pressed={topic === item.id}
                className="h-9 rounded-[3px] border border-border px-3 text-sm transition-colors duration-200 hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <label className="relative block lg:w-72">
          <span className="sr-only">Search articles</span>
          <Icon name="search" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
            className="field h-10 py-0 pl-9 text-[0.9375rem]"
          />
        </label>
      </div>

      <p className="label py-4" role="status" aria-live="polite">
        {visible.length} {visible.length === 1 ? "article" : "articles"}
      </p>

      {visible.length === 0 ? (
        <div className="border-t border-border py-12">
          <p className="font-display text-2xl tracking-tight">Nothing matches that.</p>
          <p className="mt-2 text-muted">Try a different word, or clear the filters.</p>
          <button
            type="button"
            onClick={() => {
              setTopic("all");
              setQuery("");
            }}
            className="btn-secondary mt-6"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ol>
          {visible.map((post) => (
            <li key={post.slug} className="border-t border-border">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-x-8 gap-y-2 py-6 md:grid-cols-12 md:py-7"
              >
                <time dateTime={post.date} className="label md:col-span-2 md:pt-1.5">
                  {shortDate.format(new Date(post.date))}
                </time>
                <span className="md:col-span-7">
                  <span className="block font-display text-[1.375rem] leading-snug tracking-tight transition-colors duration-200 group-hover:text-accent md:text-2xl">
                    {post.title}
                  </span>
                  <span className="mt-2 line-clamp-2 block text-[0.9375rem] text-muted">
                    {post.description}
                  </span>
                </span>
                <span className="label md:col-span-3 md:pt-1.5 md:text-right">
                  {post.category}
                  <span className="block normal-case tracking-normal">{post.readingTime}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
