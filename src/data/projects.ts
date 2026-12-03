// Shared project query, so the home timeline and the /projects pages agree on
// what is listed and in what order.
import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** All published (non-draft) projects, newest first. */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection("projects", ({ data }) => !data.draft);
	return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
