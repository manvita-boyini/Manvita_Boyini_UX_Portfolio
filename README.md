# Manvita_Boyini_UX_Portfolio
Personal UX/Product Design Portfolio

## Development
- `npm install`, then `npm run dev` (local) or `npm run build` (type-check + production build).
- `reference.html` is the original mockup, kept untouched as the design reference.
- Content lives in `src/data/` (`projects.ts`, `philosophy.ts`, `links.ts`). Empty links and missing project images render as inert placeholders until filled in.
- Adding a case-study route later: each project has a `slug`, so `/projects/:slug` can be added with `react-router` and `Project.href` set.
