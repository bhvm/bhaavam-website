import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar } from "lucide-react";
import { getAllPosts, getPost, shareImage } from "@/lib/blog";
import { siteConfig } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/news-and-blogs/${post.slug}`;
  const image = shareImage(post);
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      siteName: siteConfig.name,
      publishedTime: post.date,
      images: [{ url: image, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [image],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: new URL(shareImage(post), siteConfig.url).toString(),
    mainEntityOfPage: new URL(`/news-and-blogs/${post.slug}`, siteConfig.url).toString(),
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <main id="main-content">
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Link
          href="/news-and-blogs"
          className="text-sm text-blush-700 hover:underline"
        >
          ← All news & blogs
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex rounded-full bg-blush-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blush-800">
            {post.category === "Blog" ? "Blog Article" : post.category}
          </span>
          <time
            dateTime={post.date}
            className="flex items-center gap-1.5 text-sm text-ink-light"
          >
            <Calendar className="h-4 w-4" aria-hidden />
            {new Date(post.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {post.excerpt}
          </p>
        )}

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-blush-100 bg-blush-50 shadow-sm">
          <Image
            src={post.cover}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <div
          className="post-body mt-10"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        <hr className="my-12 border-blush-100" />
        <Link
          href="/news-and-blogs"
          className="text-sm font-semibold text-blush-700 hover:underline"
        >
          ← Back to all news & blogs
        </Link>
      </article>
    </main>
  );
}
