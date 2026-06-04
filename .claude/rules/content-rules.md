---
globs: ["content/**", "src/app/**"]
---

- Every MDX file in `content/projects/` (and `content/blog/`, when phase 2 lands) must have all required frontmatter fields before it can be committed. Missing fields are a blocker. A project must include a non-empty `images` set.
- Every entry in `content/gallery.json` must have all required fields (`id`, `src`, `type`, `title`, `aspect`, `date`); `type` must be `image` or `video`. Missing/invalid fields are a blocker.
- Never put placeholder content ("Lorem ipsum", "TBD", "coming soon") in MDX files. If content isn't ready, the file doesn't exist yet.
- `src/app/` pages are route containers only — no business logic, no direct data fetching in JSX. Use server components and `src/lib/` utilities.
- Image/video assets live under `public/projects/{slug}/` and `public/gallery/`, never in `content/`.
- Never commit `.env.local`. Klaviyo API key stays out of the repo.
