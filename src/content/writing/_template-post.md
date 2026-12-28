---
# General post. Copy this file, rename it (no leading underscore) and fill it in.
title: "Post title"
date: 2026-12-01
kind: post
summary: "One or two sentences shown on the writing page."
takeaway: "One line for the sticky note. Delete this line to skip it."
art: laptop             # doodle beside the title (names are in Doodle.astro)
project:                # the project card. Delete this whole block if the post isn't about a project.
  name: "Project name"
  blurb: "What it does, in one line."
  stack: ["Kotlin", "SQLite"]
  repo: https://github.com/darpan-chapagain/project-name
  live: https://example.com
  # The clip on the card. Save it in public/media/ first, then delete the # signs.
  # demo:
  #   src: /media/my-clip.mp4       # mp4, webm, gif, png, jpg or webp
  #   alt: "What the clip shows"
  #   caption: "Optional caption"
draft: true             # drafts show in `npm run dev` only. Set to false to publish.
---

Write the post here in Markdown.

Clips, GIFs and pictures go in `public/media/`. Put each on its own line, like this:

    ![What it shows](/media/my-clip.mp4 "Optional caption")

Keep clips short and under about 2MB. An MP4 is far smaller than the same GIF.

Code gets a file name and a copy button:

```ts title="example.ts"
const hello = 'world';
```
