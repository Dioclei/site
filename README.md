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

- `src/content/projects/`: one Markdown/MDX file per project. The frontmatter drives the home timeline (schema in `src/content.config.ts`); the body is the writeup.
- `src/assets/projects/`: project images, optimized at build time.
- `src/styles/global.css`: design tokens (colors, fonts) in the `@theme` block.
- `src/consts.ts`: site title, description and top-bar tabs.
- `src/pages/api/`: server endpoints. Everything else is prerendered as static HTML.
- `src/components/*.vue`: interactive Vue islands (use a `client:*` directive to hydrate).

## Notes

- Keep the `vite` devDependency on the same major version that Astro uses. Otherwise npm can install a second copy of Vite and the dev server crashes.
