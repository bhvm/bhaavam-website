import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Blog posts live in content/blog/<slug>/index.md, with their images in the
 * same folder. The folder name is the post's URL: /news-and-blogs/<slug>.
 */
const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const FALLBACK_COVER = "/images/brand/icon.jpeg";

export interface PostSummary {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD, or "" when the post has no date */
  date: string;
  category: string;
  /** Public URL of the cover image (the Bhaavam logo when the post has none) */
  cover: string;
  /** False when the post has no cover of its own and shows the logo instead */
  hasCover: boolean;
  excerpt: string;
}

export interface Post extends PostSummary {
  /** Rendered HTML of the post body */
  html: string;
}

function toIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "").slice(0, 10);
}

/** Turn a path written in a post ("photo.jpg", "./photo.jpg") into a public URL */
function assetUrl(slug: string, src: string): string {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("/") || src.startsWith("data:")) {
    return src;
  }
  return `/blog/${slug}/${src.replace(/^\.\//, "")}`;
}

function readPostFile(slug: string) {
  const file = path.join(BLOG_DIR, slug, "index.md");
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const summary: PostSummary = {
    slug,
    title: String(data.title ?? slug),
    date: toIsoDate(data.date),
    category: String(data.category ?? "Blog"),
    cover: data.cover ? assetUrl(slug, String(data.cover)) : FALLBACK_COVER,
    hasCover: Boolean(data.cover),
    excerpt: String(data.excerpt ?? ""),
  };
  return { summary, content, draft: data.draft === true };
}

function listSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((name) => fs.existsSync(path.join(BLOG_DIR, name, "index.md")));
}

/** All published posts, newest first. Posts without a date come last, by title. */
export function getAllPosts(): PostSummary[] {
  return listSlugs()
    .map(readPostFile)
    .filter((p) => !p.draft)
    .map((p) => p.summary)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
}

export function getPost(slug: string): Post | null {
  if (!listSlugs().includes(slug)) return null;
  const { summary, content, draft } = readPostFile(slug);
  if (draft) return null;

  const renderer = new marked.Renderer();
  const baseImage = renderer.image.bind(renderer);
  renderer.image = (token) => baseImage({ ...token, href: assetUrl(slug, token.href) });

  const html = marked.parse(content, { renderer, async: false }) as string;
  return { ...summary, html };
}

/** A social-share image: SVG covers are not supported by most platforms */
export function shareImage(post: PostSummary): string {
  return post.cover.endsWith(".svg") ? FALLBACK_COVER : post.cover;
}
