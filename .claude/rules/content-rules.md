---
globs: ["content/**", "src/app/**"]
---

- Every MDX file in `content/blog/` and `content/work/` must have all required frontmatter fields before it can be committed. Missing fields are a blocker.
- Never put placeholder content ("Lorem ipsum", "TBD", "coming soon") in MDX files. If content isn't ready, the file doesn't exist yet.
- `src/app/` pages are route containers only — no business logic, no direct data fetching in JSX. Use server components and `src/lib/` utilities.
- Image files for a blog post go in `public/blog/{slug}/` not in `content/blog/`.
- Never commit `.env.local`. Klaviyo API key stays out of the repo.
