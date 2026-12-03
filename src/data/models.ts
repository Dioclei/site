// Shared model queries, and the matching between a project's `models:` names and
// model pages (by title or alias, ignoring case and surrounding spaces).
import { getCollection, type CollectionEntry } from "astro:content";
import type { Project } from "./projects";

export type Model = CollectionEntry<"models">;

const key = (name: string) => name.trim().toLowerCase();

/**
 * Order of tasks on the /models page: vision first, then regression.
 * Matching ignores case. Tasks not listed here go last, A to Z.
 */
const TASK_ORDER = [
	// vision models
	"Image classification",
	"Object detection",
	"Segmentation",

	// statistical models
	"Regression",

];

const compare = (a: string, b: string) => a.localeCompare(b, "en", { sensitivity: "base" });

/** Position of a task in TASK_ORDER (unlisted tasks after all listed ones). */
const taskRank = (task: string) => {
	const i = TASK_ORDER.findIndex((t) => key(t) === key(task));
	return i === -1 ? TASK_ORDER.length : i;
};

/** All published (non-draft) models, in TASK_ORDER, then by name. */
export async function getModels(): Promise<Model[]> {
	const models = await getCollection("models", ({ data }) => !data.draft);
	return models.sort(
		(a, b) =>
			taskRank(a.data.task) - taskRank(b.data.task) ||
			compare(a.data.task, b.data.task) ||
			compare(a.data.title, b.data.title),
	);
}

/** Every name a model goes by: its title and aliases. */
const namesOf = (model: Model) => [model.data.title, ...model.data.aliases].map(key);

/** Model name (as written in a project) → its page URL, for every name that has a page. */
export function modelLinks(models: Model[]): Map<string, string> {
	return new Map(models.flatMap((model) => namesOf(model).map((name) => [name, `/models/${model.id}`])));
}

/** Look up a model name from a project's `models:` in a map from modelLinks(). */
export const linkFor = (links: Map<string, string>, name: string) => links.get(key(name));

/** The projects that list this model (by title or alias), in the order given. */
export function projectsUsing(model: Model, projects: Project[]): Project[] {
	const names = new Set(namesOf(model));
	return projects.filter((project) => project.data.models.some((name) => names.has(key(name))));
}
