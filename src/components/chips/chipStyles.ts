// Chip styles for the tech chips, one per category.
// All chips rest flush with their surface; hover only highlights them (size and position never change).
// Languages and models look the same everywhere (only their hover changes); the neutral chip depends on what it sits on.
import type { TechKind } from "../../data/tech";

export interface ChipStyle {
	/** Classes for the chip itself. */
	chip: string;
	/** Classes for the small category icon inside the chip. */
	icon: string;
	/** Hover highlight (colour/glow only). */
	hover: string;
}

/** What the chips sit on: a paper recipe card, or the dark stone page. */
export type ChipSurface = "paper" | "stone";

/**
 * Coloured chips look the same on both surfaces; only the hover differs.
 * On paper a soft, light glow blends in; on the dark stone the same glow reads as
 * a bright halo, so there the chip only brightens.
 */
function coloured(chip: string, glow: string): Record<ChipSurface, ChipStyle> {
	return {
		paper: { chip, icon: "opacity-90", hover: `hover:brightness-110 ${glow}` },
		stone: { chip, icon: "opacity-90", hover: "hover:brightness-110" },
	};
}

/** Languages: orange gradient. */
const language = coloured(
	"rounded-full bg-linear-to-r from-accent to-apricot px-3 py-1.25 text-xs font-semibold text-white",
	"hover:shadow-[0_6px_16px_-6px_rgb(251_185_138/0.6)]",
);

/** Models: blue gradient. */
const model = coloured(
	"rounded-full bg-linear-to-r from-blue to-sky px-3 py-1.25 text-xs font-semibold text-white",
	"hover:shadow-[0_6px_16px_-6px_rgb(156_192_242/0.6)]",
);

/** Everything else (databases, libraries, tools), and Key skills. */
export const NEUTRAL_CHIP: Record<ChipSurface, ChipStyle> = {
	/** On a card: a flat ink tint. */
	paper: {
		chip: "rounded-full bg-ink/7 px-3 py-1.25 text-xs font-semibold text-ink/80",
		icon: "text-ink/55",
		hover: "hover:bg-ink/12",
	},
	/** On the stone page: a translucent white pill with a faint edge. */
	stone: {
		chip: "rounded-full border border-white/14 bg-white/9 px-2.75 py-1 text-xs font-semibold text-white/85",
		icon: "text-white/60",
		hover: "hover:bg-white/15",
	},
};

export function chipStyle(kind: TechKind, surface: ChipSurface): ChipStyle {
	if (kind === "language") return language[surface];
	if (kind === "model") return model[surface];
	return NEUTRAL_CHIP[surface];
}
