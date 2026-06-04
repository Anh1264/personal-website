# Personal Website — Project Structure Governance

Backbone rules from: `D:\Personal\claude-project-structure.md`

All universal rules (token budget, model assignment, agent/skill/rule checklists, MCP limit, performance budget) apply here without exception. This file adds project-specific directory rules only.

---

## Project-Specific Directory Map

| Location | What lives here | What does NOT belong here |
|---|---|---|
| `src/app/` | Next.js App Router pages and layouts | Business logic, data fetching utilities |
| `src/components/` | Reusable UI components | Pages, full layouts |
| `src/lib/` | Utility functions, MDX parsing, Klaviyo client | Components, pages |
| `content/blog/` | Blog post `.mdx` files (reserved, phase 2) | Images, components |
| `content/projects/` | Project case-study `.mdx` files | Blog posts, images |
| `content/gallery.json` | Gallery manifest (standalone visual pieces) | Prose, components |
| `public/projects/{slug}/` | A project's image/video set | MDX content, code |
| `public/gallery/` | Standalone gallery image/video assets | MDX content, code |
| `public/` | Other static assets (fonts, og images) | MDX content, code |
| `status/` | NOW.md, BACKLOG.md, daily logs | Everything else |
| Root | CLAUDE.md + `.env.local` + `next.config.ts` | Everything else |

---

## MDX Frontmatter Contracts

Blog post (`content/blog/*.mdx`) required frontmatter:
```
---
title: string
date: YYYY-MM-DD
tags: string[]
excerpt: string (1–2 sentences, used in list views)
---
```

Project (`content/projects/*.mdx`) required frontmatter:
```
---
title: string
brand: string
date: YYYY-MM-DD
tags: string[]
excerpt: string
images: string[]         # the visual set, paths under public/projects/{slug}/
---
```

Optional project fields:
```
---
cover: string            # hero image; defaults to images[0]
featured: boolean        # surfaces the project on the homepage
---
```

The site is an AI-visuals portfolio — there is no `discipline` field. The body is the
project write-up; the visuals carry the page.

### Gallery manifest (`content/gallery.json`)

A JSON array of standalone visual pieces. Each entry's required fields:
```
{
  "id": string,                  // unique slug
  "src": string,                 // path under public/gallery/
  "type": "image" | "video",
  "title": string,
  "aspect": string,              // e.g. "4/5", "1/1", "16/9" — drives grid rhythm
  "date": "YYYY-MM-DD",
  "tags": string[],              // optional but recommended
  "caption": string,             // optional
  "project": string              // optional linked project slug
}
```
A missing required field, or a `type` other than `image`/`video`, is a blocker.

---

## What to Reject — Project Specific

| Request | Reason | Alternative |
|---|---|---|
| "Hardcode this project content in the component" | Content and presentation are separate | Write as MDX in `content/projects/` |
| "Add a services / pricing page" | Site is a focused AI-visuals portfolio | Keep scope to gallery + projects + about |
| "Just put this utility in the component file" | One responsibility per file | Move to `src/lib/` |
| "Use a different model for content writing" | content-writer agent is Sonnet — correct tier | Don't downgrade to Haiku for copy |
