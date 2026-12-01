// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vue from "@astrojs/vue";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	// TODO: replace with your real domain (used for sitemap + canonical URLs)
	site: "https://example.com",
	integrations: [mdx(), sitemap(), vue()],
	// The Cloudflare adapter otherwise auto-enables sessions and provisions a KV
	// namespace on deploy. Remove this line if you ever need Astro.session.
	session: false,
	adapter: cloudflare({
		// Optimize images at build time with Sharp for prerendered pages
		// (no Cloudflare Images binding / billing needed).
		imageService: "compile",
	}),
	vite: {
		plugins: [tailwindcss()],
	},
});
