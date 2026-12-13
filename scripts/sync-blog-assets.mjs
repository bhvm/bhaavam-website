/**
 * Copies images that sit next to each post in content/blog/<slug>/
 * into public/blog/<slug>/ so the site can serve them.
 * Runs automatically from next.config.mjs on every `next dev` / `next build`.
 * public/blog/ is generated: do not edit it by hand (it is git-ignored).
 */
import fs from "node:fs";
import path from "node:path";

export function syncBlogAssets(root = process.cwd()) {
  const src = path.join(root, "content", "blog");
  const dest = path.join(root, "public", "blog");
  fs.rmSync(dest, { recursive: true, force: true });
  if (!fs.existsSync(src)) return;

  for (const slug of fs.readdirSync(src)) {
    const postDir = path.join(src, slug);
    if (!fs.statSync(postDir).isDirectory()) continue;
    for (const file of fs.readdirSync(postDir)) {
      if (file.endsWith(".md") || file.startsWith(".")) continue;
      const from = path.join(postDir, file);
      if (!fs.statSync(from).isFile()) continue;
      fs.mkdirSync(path.join(dest, slug), { recursive: true });
      fs.copyFileSync(from, path.join(dest, slug, file));
    }
  }
}
