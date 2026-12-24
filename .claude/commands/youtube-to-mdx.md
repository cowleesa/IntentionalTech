# youtube-to-mdx

Convert a YouTube video into a fully-structured MDX blog post for the Intentional Tech site.

## Usage

```
/youtube-to-mdx <YouTube URL or video ID> [--images "url1, url2, ..."]
```

## What to do

You will be given a YouTube video URL or ID, and optionally a comma-separated list of image URLs to embed in the post.

### Step 1 — Gather video metadata

Fetch the video page or use the provided URL to retrieve:

- Video title
- Video description
- Upload date
- Channel name (should be "Intentional Tech")
- Video ID (the `v=` parameter from the URL)

### Step 2 — Generate the slug

Convert the video title to a URL-safe slug:

- Lowercase everything
- Replace spaces and special characters with hyphens
- Strip apostrophes and punctuation
- Trim leading/trailing hyphens

Example: "The Gamer Dad's Ultimate Survival Guide" → `gamer-dad-survival-guide`

### Step 3 — Write the MDX frontmatter

```mdx
---
title: "<video title>"
pubDate: <upload date as YYYY-MM-DD>
description: "<one or two sentence summary drawn from the video description>"
author: "Chris Cowley"
tags: [<2–4 relevant lowercase tags>]
image: "<URL of the first supplied image, if any>"
youtube: "<video ID>"
---
```

- The `image` field should be set to the first image URL from `--images` if one was supplied. This becomes the Open Graph image for the post.
- If no image is supplied, omit the `image` field.
- The `youtube` field is required and must match the ID in the `<YouTube>` block (Step 6). It does not put a player on the article page by itself.
- Tags should be chosen from the video's topic. Common tags: `handhelds`, `retro`, `lifestyle`, `reviews`, `nintendo`, `steam-deck`, `pc-gaming`, `mobile`.

### Step 4 — Write the MDX imports

```mdx
import Kicker from "/src/components/Kicker.astro";
import YouTube from "/src/components/YouTube.astro";
import Image from "/src/components/Image.astro";
```

The `YouTube` import is required in every post. Only import `Image` if images were supplied.

### Step 5 — Write the Kicker block

```mdx
<Kicker
  title="<video title>"
  kicker="<one sentence hook — the core promise or tension of the article>"
/>
```

### Step 6 — Embed the YouTube video (mandatory)

Every post must include this block, directly after the Kicker and before the first `##` heading. The site builds without it, so a missing block goes unnoticed. Never leave it out.

```mdx
<YouTube
  id="<video ID>"
  title="<video title>"
  caption="<video title> • Intentional Tech • Uploaded <Month DD, YYYY>"
/>
```

If the video ID is unknown, ask for it. If the video isn't uploaded yet, use `VIDEO_ID_PENDING` as the ID here and in the frontmatter, and tell the user it must be replaced before publishing.

### Step 7 — Write the article body

Using the video description and title as a guide, write 600–1200 words of blog post content structured as:

- 3–5 `##` section headings that naturally break the topic into chapters
- 2–4 paragraphs per section
- Conversational tone — direct, honest, enthusiastic but not hyperbolic
- Match the voice and style of existing posts in `src/content/blog/`
- Do not overuse em-dash. Find alternative phrasing that appears more natural.

**Image placement rules:**

If `--images` were supplied, distribute them across the article body at natural section breaks using the `Image` component:

```mdx
<Image
  src="<image URL>"
  alt="<descriptive alt text for the image>"
  caption="<optional short caption>"
/>
```

- Place the **first image** immediately after the first `##` heading (before its paragraph text).
- Distribute remaining images one per section, at the start of that section.
- Do not place more than one image per section.
- If there are more sections than images, leave later sections without images.

### Step 8 — Add internal links (mandatory)

Every post must link to other Intentional Tech posts, for SEO and navigation:

- Include at least three links to three different existing posts, written as
  `[natural phrase](/blog/<slug>)`.
- Link words already in the prose, at the first natural mention, and spread the
  links through the article. The link text should describe the post it goes to
  (a product name, for example), never "click here" or "read more".
- Choose posts a reader of this article would want next: reviews of products
  mentioned, direct comparisons, or the same theme. Don't force a link.
- Never link an article to itself, and never put links in headings, the Kicker,
  or a sponsor disclosure.
- Only link to posts that exist. List `src/content/blog/` and use the filename without `.mdx` as the slug. Never guess a slug.

### Step 9 — Output the file

Write the complete MDX file to:

```
src/content/blog/<slug>.mdx
```

Confirm the file path and slug with the user before writing.

### Step 10 — Check the video embed and internal links

Re-read the saved file and confirm all of these are present:

- `youtube: "<video ID>"` in the frontmatter
- `import YouTube from "/src/components/YouTube.astro";`
- The `<YouTube ... />` block, with the same ID as the frontmatter
- At least three `/blog/<slug>` links to different posts, each matching a file in `src/content/blog/`

If anything is missing, fix it and check again. Do not report the post as finished until this passes.

## Example output structure

```mdx
---
title: "The Gamer Dad's Ultimate Survival Guide"
pubDate: 2026-01-24
description: "Becoming a parent changes everything — but it doesn't have to mean giving up gaming. Here's how to make it work."
author: "Chris Cowley"
tags: ["lifestyle", "handhelds"]
image: "/images/gamer-dad.jpg"
youtube: "bra5BMlEjpI"
---

import Kicker from "/src/components/Kicker.astro";
import YouTube from "/src/components/YouTube.astro";
import Image from "/src/components/Image.astro";

<Kicker
  title="The Gamer Dad's Ultimate Survival Guide"
  kicker="Your routine will shift, your energy will dip, and your free time will all but vanish — but gaming can still have a place in your life."
/>

<YouTube
  id="bra5BMlEjpI"
  title="The Gamer Dad's Ultimate Survival Guide"
  caption="The Gamer Dad's Ultimate Survival Guide • Intentional Tech • Uploaded Jan 24, 2026"
/>

## Gaming and Parenthood Aren't Mutually Exclusive

<Image
  src="/images/gamer-dad.jpg"
  alt="A parent playing a handheld console while a child sleeps nearby"
  caption="Finding the pockets — gaming as a parent."
/>

...article content...
```
