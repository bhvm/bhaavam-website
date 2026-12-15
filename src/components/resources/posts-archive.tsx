import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import type { PostSummary } from "@/lib/blog";
import { FadeIn } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function PostsArchive({ posts }: { posts: PostSummary[] }) {
  return (
    <section
      id="all-posts"
      className="scroll-mt-24 pb-16 sm:pb-20"
      aria-label="All news and blogs"
    >
      <div className="relative mt-10">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <FadeIn key={post.slug} delay={index * 0.04}>
              <li className="h-full">
                <Link
                  href={`/news-and-blogs/${post.slug}`}
                  className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-400"
                >
                  <Card className="flex h-full flex-col overflow-hidden border border-blush-100/80 bg-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-blush-100/40">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                      <Image
                        src={post.cover}
                        alt=""
                        fill
                        className={cn(
                          "transition-transform duration-500 group-hover:scale-105",
                          post.hasCover ? "object-cover" : "object-contain p-8"
                        )}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex rounded-full bg-blush-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-blush-700">
                          {post.category === "Blog" ? "Blog Article" : post.category}
                        </span>
                      </div>
                      <CardTitle className="mt-2 text-lg leading-snug transition-colors group-hover:text-blush-700">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col justify-between">
                      <CardDescription className="line-clamp-3 text-base text-ink-muted">
                        {post.excerpt}
                      </CardDescription>
                      <div className="mt-4 flex items-center justify-between border-t border-cream-200 pt-3 text-xs text-ink-light">
                        {post.date && (
                          <time dateTime={post.date} className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" aria-hidden />
                            {new Date(post.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        )}
                        <span className="ml-auto font-semibold text-blush-600 group-hover:underline">
                          Read {post.category === "Blog" ? "Article" : "More"} →
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </li>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
