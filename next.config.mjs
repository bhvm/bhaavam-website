import { syncBlogAssets } from "./scripts/sync-blog-assets.mjs";

// Make images in content/blog/<slug>/ available at /blog/<slug>/<file>
syncBlogAssets();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "scontent.cdninstagram.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
