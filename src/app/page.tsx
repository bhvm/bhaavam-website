import { HeroSection } from "@/components/home/hero-section";
import { MissionSection } from "@/components/home/mission-section";
import { PostsCarousel } from "@/components/home/posts-carousel";
import { ImpactStats } from "@/components/home/impact-stats";
import { CtaSection } from "@/components/home/cta-section";
import { getAllPosts } from "@/lib/blog";

/** How many of the newest posts the homepage carousel shows */
const HOMEPAGE_POSTS = 5;

/**
 * Home / Landing page for Bhaavam Foundation
 */
export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <MissionSection />
      <PostsCarousel posts={getAllPosts().slice(0, HOMEPAGE_POSTS)} />
      <ImpactStats />
      <CtaSection />
    </main>
  );
}
