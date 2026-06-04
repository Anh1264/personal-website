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
| `content/blog/` | Blog post `.mdx` files | Images, components |
| `content/work/` | Case study `.mdx` files | Blog posts, images |
| `public/` | Static assets (images, fonts, og images) | MDX content, code |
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

Case study (`content/work/*.mdx`) required frontmatter:
```
---
title: string
brand: string
date: YYYY-MM-DD
tags: string[]
excerpt: string
---
```

---

## What to Reject — Project Specific

| Request | Reason | Alternative |
|---|---|---|
| "Hardcode this blog post content in the component" | Content and presentation are separate | Write as MDX in `content/blog/` |
| "Just put this utility in the component file" | One responsibility per file | Move to `src/lib/` |
| "Use a different model for content writing" | content-writer agent is Sonnet — correct tier | Don't downgrade to Haiku for copy |
