// Small helpers shared by the card components.

export const formatDate = (date: Date) =>
	date.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

/** "01", "02", … for the recipe number (position on the home timeline, top = 01). */
export const recipeNumber = (index: number) => String(index + 1).padStart(2, "0");

/**
 * A slight, varied tilt so paper cards look hand-placed.
 * Pair with a rotate transition and `group-hover:rotate-0` to straighten on hover.
 */
export const tilt = (index: number) => ["-rotate-1", "rotate-1", "rotate-[0.5deg]", "-rotate-[0.5deg]"][index % 4];
