import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/blog/PostArticle";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { ogImage, profile, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  // Only raster covers make valid social previews.
  const cover = post.coverImage?.src.endsWith(".svg") ? undefined : post.coverImage?.src;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: "./" },
    openGraph: {
      type: "article",
      url: "./",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [profile.name],
      tags: post.tags,
      images: [cover ?? ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const index = all.findIndex((item) => item.slug === slug);
  const pick = (item?: (typeof all)[number]) => item && { slug: item.slug, title: item.title };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: profile.name, url: `${siteUrl}/` },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}/`,
    ...(post.coverImage ? { image: `${siteUrl}${post.coverImage.src}` } : {}),
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <PostArticle post={post} newer={pick(all[index - 1])} older={pick(all[index + 1])} />
    </>
  );
}
