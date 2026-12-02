# site

Personal portfolio built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com) and [Vue](https://vuejs.org), deployed to Cloudflare Workers.

## Getting started

```sh
nvm use        # Node 26 (see .nvmrc)
npm install
npm run dev    # http://localhost:4321
```

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Local dev server (runs in the Workers runtime)        |
| `npm run build`   | Type-check and build to `dist/`                       |
| `npm run preview` | Build, then serve the production output locally       |
| `npm run check`   | Type-check, build and do a deploy dry-run             |
| `npm run deploy`  | Build and deploy to Cloudflare                        |

## Where things live

- `src/content/projects/`: one Markdown/MDX file per project. The frontmatter (`title`, `summary`, `date`, `models`, `tech`, `tags`) drives the home timeline (schema in `src/content.config.ts`); the body is the writeup.
- `src/data/about.ts`: About section text, skills and tech lists.
- `src/data/tech.ts`: which category each technology belongs to (language, database, library, tool). Add new names here.
- `src/consts.ts`: site title, top-bar tabs, and which card design, chip style and chip icon the home page uses.
- `src/styles/global.css`: design tokens (colors, fonts) in the `@theme` block.
- `src/components/cards/`: project cards.
  - `PaperCard.astro`: the home page card.
  - `GlassCard.astro`: Card Lab only, kept for comparison.
  - `variants.ts`: every card design (surface + chip layout).
  - `PaperShell.astro` / `GlassShell.astro`: the card backgrounds (tape and wobble, frosted glass).
- `src/components/chips/`: model and tech chips, their styles (`chipStyles.ts`) and icons (`ModelIcon`, `TechIcon`).
- `src/components/lab/`: helpers used only by the Card Lab.
- `src/pages/card-lab.astro`: design lab showing every card and chip. Remove it (and its tab) once the design is final.
- `src/pages/api/`: server endpoints. Everything else is prerendered as static HTML.
- `src/components/*.vue`: interactive Vue islands (use a `client:*` directive to hydrate).

## Notes

- Keep the `vite` devDependency on the same major version that Astro uses. Otherwise npm can install a second copy of Vite and the dev server crashes.
- After changing the project schema (`src/content.config.ts`) or switching branches, restart the dev server. If it crashes with `… is not iterable`, stop it, delete `.astro/data-store.json`, and start it again.
