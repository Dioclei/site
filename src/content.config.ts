import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

/**
 * Projects shown on the home timeline.
 * One Markdown/MDX file per project in src/content/projects/.
 * The frontmatter drives the timeline card; the body is the future writeup.
 */
const projects = defineCollection({
	loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			/** One or two sentences shown on the timeline card. */
			summary: z.string(),
			/** When the project happened; the timeline is sorted newest first. */
			date: z.coerce.date(),
			/** Cover image, relative to the Markdown file (optimized at build time). Not shown on the timeline yet. */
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
