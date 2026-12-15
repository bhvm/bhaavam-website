import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { navigation, siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navigation.map((item) => ({
    url: new URL(item.href, siteConfig.url).toString(),
  }));
  const posts = getAllPosts().map((post) => ({
    url: new URL(`/news-and-blogs/${post.slug}`, siteConfig.url).toString(),
    lastModified: post.date || undefined,
  }));
  return [...pages, ...posts];
}
