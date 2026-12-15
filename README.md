# Bhaavam Foundation Website

A modern, empathetic mental health aid website for [Bhaavam Foundation](https://www.instagram.com/bhaavam_foundation) (`@bhaavam_foundation`).

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS** - calming blush, cream, and ink palette
- **Radix UI** primitives + shadcn-style components
- **Framer Motion** - gentle, reduced-motion-aware animations
- **Lucide React** icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
content/
└── blog/                     # One folder per blog post (see "Adding a blog post")

public/
└── images/
    ├── brand/                # Logo and brand imagery
    └── team/                 # Founder photos

src/
├── app/                      # Routes and global layout
├── components/
│   ├── home/                 # Homepage sections
│   ├── layout/               # Header and footer
│   ├── motion/               # Framer Motion wrappers
│   ├── resources/            # News & Blogs list
│   └── ui/                   # Buttons, cards, primitives
├── content/
│   ├── site/                 # Hero, nav, mission, footer copy
│   └── social/               # Instagram profile and post summaries
└── lib/
    ├── blog.ts               # Reads posts from content/blog
    └── utils.ts              # cn() helper
```

## Pages

- `/` - Home: hero, mission pillars, latest posts, impact stats, CTA
- `/about` - Foundation story, mission, and values
- `/news-and-blogs` - All posts, newest first
- `/news-and-blogs/<post-folder-name>` - One page per post
- `/contact` - Get involved and support/contact entry point

## Content Workflow

Most content edits live in `src/content`:

- `src/content/site/index.ts`
  Change the site name, tagline, navigation, hero copy, mission pillars, stats, and footer-linked content here.
- `src/content/social/index.ts`
  Update Instagram profile details, follower counts, post summaries, and recommendation content here.

Blog posts live in `content/blog/` (see below).

## Adding a blog post

Every post is a folder inside `content/blog/`. The folder name becomes the
post's web address, so `content/blog/world-mental-health-day/` is published at
`https://www.bhaavam.org/news-and-blogs/world-mental-health-day`.

1. Create a folder in `content/blog/`. Use lowercase words joined by dashes,
   for example `world-mental-health-day`.
2. Put the cover photo in that folder, for example `cover.jpg`, along with any
   other photos the post uses.
3. Create `index.md` in the same folder and start it like this:

   ```markdown
   ---
   title: World Mental Health Day at Bhaavam
   date: 2026-10-10
   category: News
   cover: cover.jpg
   excerpt: One or two sentences shown on the list, the homepage, and when the link is shared.
   ---
   Write the post here. Leave an empty line between paragraphs.

   ### A smaller heading

   * A bullet point
   * **Bold words** and *italic words*

   ![Volunteers at the session](group-photo.jpg)
   ```

   - `date` is the publish date (YYYY-MM-DD). Posts are listed newest first,
     and the 5 newest also appear in the homepage carousel.
     If you leave it out, no date is shown and the post is listed last.
   - `cover` can be left out too. The card then shows the Bhaavam logo.
   - `category` is the label on the card, usually `News`, `Blog`, or `Review`.
   - To link to a photo in the folder, write just its file name, as in the
     last line above.
   - Add `draft: true` to keep a post off the site while you work on it.
4. Run `npm run dev` and open http://localhost:3000/news-and-blogs to check it.
5. Commit and push. Once the change reaches `main`, Vercel publishes it.

Use JPG or PNG for covers: WhatsApp, LinkedIn, and other apps show the cover
when a post link is shared, and they do not show SVG images. Keep photos under
about 500 KB so pages stay fast.

The site copies the photos into `public/blog/` on every build. That folder is
generated, so edit the photos in `content/blog/` instead.

The format (a folder per post with `index.md` and its photos) also works with
Git-based editors such as Decap CMS or TinaCMS, if we add a web editor later.

## Accessibility

- Semantic HTML (`main`, `section`, `nav`, `footer`)
- Skip-to-content link
- ARIA labels on navigation and interactive controls
- `prefers-reduced-motion` respected
- WCAG-minded contrast for calm, readable pages

## Notes

- Foundation copy and recommendations are synced from the public Instagram profile **[@bhaavam_foundation](https://www.instagram.com/bhaavam_foundation/)**.
- The app uses local content files (TypeScript for site copy, Markdown for blog posts), so there is no CMS to run or pay for.

## License

Private - Bhaavam Foundation.
