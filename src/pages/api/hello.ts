import type { APIRoute } from "astro";

// Rendered on demand by the Worker (the rest of the site is prerendered).
export const prerender = false;

export const GET: APIRoute = ({ request }) => {
	return Response.json({
		message: "Hello from the Worker",
		colo: request.cf?.colo ?? "local",
		time: new Date().toISOString(),
	});
};
