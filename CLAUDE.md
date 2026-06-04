# Anh's Personal Website

## What this is
A focused **AI-visuals portfolio** Anh sends to potential fashion/streetwear clients. The work is the pitch: campaign imagery, concept boards, look development. Built with Next.js App Router + Tailwind. Soft contact CTA; secondary Klaviyo email capture.

Two content types: **gallery pieces** (standalone visuals) and **projects** (a visual set + a short write-up). No copywriting/brand/code sections, no services page — those were intentionally dropped for focus.

## Stack
Next.js 16 App Router, TypeScript, Tailwind v4, MDX (next-mdx-remote) for project write-ups. Editorial fashion-print design system (white base, cobalt accent, sharp corners) built via the `impeccable` skill.

## Guardrails
- Projects as MDX in `content/projects/`. Gallery pieces as entries in `content/gallery.json`. Never hardcode content in components.
- Image/video assets live in `public/projects/{slug}/` and `public/gallery/`, never in `content/`.
- One component = one responsibility. No catch-all layout components.
- Before adding anything new, read `.claude/STRUCTURE.md`.
- Blog (`content/blog/`) is reserved for a possible phase 2 — not built yet.

## Session triggers
- `morning` / `standup` → NOW.md → what's the next thing to ship?
- `EOD` → write `status/log/YYYY-MM-DD.md`
- `new project` → draft MDX in `content/projects/`, frontmatter required: title, brand, date, tags, excerpt, images
- `new gallery piece` → add an entry to `content/gallery.json`, required: id, src, type, title, aspect, date
