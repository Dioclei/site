// Chip styles for the tech chips on recipe cards, one per category.
// All chips rest flush with the card; hover only highlights them (size and position never change).
import type { TechKind } from "../../data/tech";

export interface ChipStyle {
	/** Classes for the chip itself. */
	chip: string;
	/** Classes for the small category icon inside the chip. */
	icon: string;
	/** Hover highlight (colour/glow only). */
	hover: string;
}

/** Languages: orange gradient. */
const language: ChipStyle = {
	chip: "rounded-full bg-linear-to-r from-accent to-apricot px-3 py-1.25 text-xs font-semibold text-white",
	icon: "opacity-90",
	hover: "hover:brightness-110 hover:shadow-[0_6px_16px_-6px_rgb(251_185_138/0.6)]",
};

/** Models: blue gradient. */
const model: ChipStyle = {
	chip: "rounded-full bg-linear-to-r from-blue to-sky px-3 py-1.25 text-xs font-semibold text-white",
	icon: "opacity-90",
	hover: "hover:brightness-110 hover:shadow-[0_6px_16px_-6px_rgb(156_192_242/0.6)]",
};

/** Everything else (databases, libraries, tools): plain white frosted glass. Also used for Key skills. */
export const FROSTED_CHIP: ChipStyle = {
	chip: "rounded-full border border-line bg-white/45 px-3 py-1.25 text-xs font-semibold text-ink/75 backdrop-blur-md",
	icon: "text-muted",
	hover: "hover:bg-white/80",
};

export const CHIP_STYLE: Record<TechKind, ChipStyle> = {
	language,
	model,
	database: FROSTED_CHIP,
	library: FROSTED_CHIP,
	tool: FROSTED_CHIP,
};
