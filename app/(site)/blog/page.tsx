import type { Metadata } from "next";
import { PostList } from "@/components/blog/PostList";
import { getPostSummaries } from "@/lib/posts";
import { ogImage } from "@/lib/site";

const description =
  "Notes on Android and Flutter development — architecture, performance, testing and shipping mobile products that hold up in the real world.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "./",
    title: "Writing — Jash Garach",
    description,
    images: [ogImage],
  },
};

export default function BlogPage() {
  const posts = getPostSummaries();

  return (
    <div className="page pb-20 pt-12 md:pb-28 md:pt-20">
      <header className="grid gap-x-8 gap-y-4 pb-12 md:grid-cols-12 md:pb-16">
        <p className="label md:col-span-3 md:pt-4">Writing</p>
        <div className="md:col-span-9">
          <h1 className="h1 max-w-[16ch]">Notes on building mobile products.</h1>
          <p className="lead mt-6 max-w-[58ch]">
            Practical takes on Android and Flutter: architecture, performance, testing and the
            details that keep apps fast and maintainable.
          </p>
        </div>
      </header>

      <PostList posts={posts} />
    </div>
  );
}
