// Which category each technology belongs to. Drives the chip's icon, style and order.
// Add new names here as you use them in a project's `tech:` list (matching ignores case).
// Anything not listed is treated as a library, and the build prints a warning.

export type TechKind = "language" | "model" | "database" | "library" | "tool";

const CATEGORIES: Record<Exclude<TechKind, "model">, string[]> = {
	language: ["Python", "JavaScript", "TypeScript", "SQL", "R", "Java", "C++", "Go", "Rust", "Bash"],
	database: ["PostgreSQL", "MySQL", "SQLite", "Redis", "MongoDB", "DuckDB", "BigQuery", "Supabase"],
	library: [
		// Data & analytics
		"Pandas",
		"NumPy",
		"Polars",
		"Matplotlib",
		"Seaborn",
		"Plotly",
		"SciPy",
		// ML & vision
		"OpenCV",
		"scikit-learn",
		"PyTorch",
		"TensorFlow",
		"Keras",
		"Hugging Face",
		"Ultralytics",
		"XGBoost",
	],
	tool: ["Git", "Docker", "Linux", "AWS", "GCP", "Cloudflare", "Jupyter", "FastAPI", "Streamlit"],
};

const LOOKUP = new Map<string, TechKind>(
	Object.entries(CATEGORIES).flatMap(([kind, names]) => names.map((n) => [n.toLowerCase(), kind as TechKind])),
);

const warned = new Set<string>();

export function techKind(name: string): TechKind {
	const kind = LOOKUP.get(name.toLowerCase());
	if (!kind && !warned.has(name)) {
		warned.add(name);
		console.warn(`[tech] "${name}" has no category in src/data/tech.ts; showing it as a library.`);
	}
	return kind ?? "library";
}

/** Display order of chip groups: languages, then models, then everything else. */
export const KIND_ORDER: TechKind[] = ["language", "model", "database", "library", "tool"];

export interface TechItem {
	name: string;
	kind: TechKind;
}

/** Merge a project's models and tech into one ordered list of chips. */
export function orderedTech(models: string[], tech: string[]): TechItem[] {
	const items: TechItem[] = [
		...models.map((name) => ({ name, kind: "model" as const })),
		...tech.map((name) => ({ name, kind: techKind(name) })),
	];
	// Stable sort: keeps each group in the order written in the project file
	return items.sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));
}
