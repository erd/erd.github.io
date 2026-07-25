# erd.github.io

Personal website: resume, about, and (soon) a blog. Built with Astro and
deployed as a static site to GitHub Pages at https://erd.github.io/.

## Structure

- `src/pages/`: one `.astro` file per route (`about.astro` maps to `/about`)
- `src/layouts/Layout.astro`: shared shell (`<head>`, sidebar, global styles and design tokens)
- `src/components/`: reusable components (e.g. `Sidebar.astro`)
- `public/`: static assets served from the root (`avatar.png`, `favicon.svg`)
- `.github/workflows/`: `ci.yml` (build check on PRs), `deploy.yml` (deploy on push to `main`)

## Commands

```
npm install
npm run dev        # astro dev: local server with hot reload at http://localhost:4321
npm run build      # astro build: production build to dist/
npm run preview    # astro preview: serve the built dist/ locally
```

## Conventions

- Git commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) (e.g. `feat: Add blog index`).
- Pull request descriptions use the repo template (`.github/pull_request_template.md`).
- Work on a branch and open a PR; the `build` check must pass before merge. Merging to `main` auto-deploys the site.
- This is a GitHub *user* site (`erd.github.io`), so it serves from the domain root. Do not set a `base` path in `astro.config.mjs`.
- Import from `src/` with the `@/*` alias (e.g. `@/components/Sidebar.astro`), not relative paths. The alias is configured in `tsconfig.json`.
- Markdown in `src/content/blog/` is formatted with Prettier (`npm run format`); other Markdown docs are left as hand-authored.
- The design system lives in `src/layouts/Layout.astro` as CSS custom properties: the warm-minimal palette (`--bg`, `--fg`, `--accent`, `--border`) and type tokens (`--font-display`, `--font-body`, `--font-mono`). Reuse the tokens; do not hardcode colors or fonts.
- Avoid em-dashes in user-facing prose (the `—` character); prefer commas, colons, or a reworded sentence. En-dashes (`–`) in numeric ranges are fine.
- Never commit secrets or tokens.

## Code Style & Comment Rules

- DO NOT add inline comments that describe "what" the code or markup does.
- Code and markup must be self-documenting through clear naming.
- Only write comments for non-obvious logic, "why" decisions, or important gotchas.
- Never wrap changes in multi-line prose or summary explanations inside source files.
- Remove commented-out code, temporary placeholders, and debugging leftovers before completing tasks.
- Component styles belong in that component's scoped `<style>` block; shared styles and tokens belong in `Layout.astro`.
