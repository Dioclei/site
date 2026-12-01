import type { CollectionEntry } from "astro:content";
import type { ChipStyle } from "./chipStyles";

/** Props every timeline card variant receives. */
export interface CardProps {
	project: CollectionEntry<"projects">;
	/** Position in the timeline (0 = newest). */
	index: number;
	/** Which side of the rail the card sits on (desktop only). */
	side: "left" | "right";
	/** Style for the model chips, on cards that show them. */
	chipStyle?: ChipStyle;
}

export const formatDate = (date: Date) =>
	date.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export const recipeNumber = (index: number) => String(index + 1).padStart(2, "0");

/**
 * A slight, varied tilt so paper-style cards look hand-placed.
 * Pair with `transition-transform group-hover:rotate-0` to straighten on hover.
 */
export const tilt = (index: number) => ["-rotate-1", "rotate-1", "rotate-[0.5deg]", "-rotate-[0.5deg]"][index % 4];
