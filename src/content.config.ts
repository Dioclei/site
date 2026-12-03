import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

/**
 * Every project. Each one is listed on /projects and gets its own writeup page at
 * /projects/<id>; the ones marked `featured` are also shown on the home timeline.
 *
 * One folder per project in src/content/projects/, always the same shape:
 *
 *   my-project/
 *     index.md     ← frontmatter + writeup (or index.mdx)
 *     cover.png    ← optional cover image, plus any images the writeup uses
 *
 * The folder name is the URL. The frontmatter drives the cards; the body is the writeup.
 * Only `<folder>/index.md(x)` is loaded: a loose `my-project.md` is ignored.
 */
const projects = defineCollection({
	loader: glob({ base: "./src/content/projects", pattern: "*/index.{md,mdx}" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			/** One or two sentences shown on the timeline card. */
			summary: z.string(),
			/** When the project happened; the timeline is sorted newest first. */
			date: z.coerce.date(),
			/** Flagship project: also shown on the home timeline. */
			featured: z.boolean().default(false),
			/** Cover image, relative to the Markdown file (optimized at build time). Shown on the writeup page. */
			cover: image().optional(),
			coverAlt: z.string().optional(),
			tags: z.array(z.string()).default([]),
			/** AI/ML models used (e.g. YOLO, SAM3, Linear Regression); featured prominently on the cards. */
			models: z.array(z.string()).default([]),
			/** Other technologies used (languages, libraries, tools). */
			tech: z.array(z.string()).default([]),
			/** Set to true to hide a project without deleting it. */
			draft: z.boolean().default(false),
		}),
});

export const collections = { projects };
