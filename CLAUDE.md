# Anh's Personal Website

## What this is
Portfolio, blog, and public presence. Built with Next.js 15 App Router + Tailwind. Shows copywriting, fashion brand analysis, AI visual work, coding ability. Klaviyo email capture.

## Stack
Next.js 15 App Router, TypeScript, Tailwind CSS, MDX for blog and case study content.

## Content strategy
Blog posts → Reddit for feedback → Instagram for distribution. Email capture via Klaviyo.

## Guardrails
- Blog posts as MDX in `content/blog/`. Work case studies as MDX in `content/work/`. Never hardcode content in components.
- One component = one responsibility. No catch-all layout components.
- Before adding anything new, read `.claude/STRUCTURE.md`.

## Session triggers
- `morning` / `standup` → NOW.md → what's the next thing to ship?
- `EOD` → write `status/log/YYYY-MM-DD.md`
- `new post` → draft MDX in `content/blog/`, frontmatter required: title, date, tags, excerpt
- `new case study` → draft MDX in `content/work/`, frontmatter required: title, brand, date, tags
