// Every project card design, as a combination of a surface and a chip layout.
// "paper" renders PaperCard.astro (the home page card); "glass" renders GlassCard.astro
// (Card Lab only, frozen). Compare them all at /card-lab.

/** The card's material. */
export type CardSurface = "paper" | "glass";

/**
 * What sits under the title:
 * - "ingredients": description, then models + tech as an "Ingredients" list
 * - "model-chips": model chips, description, then the other tech as "Ingredients"
 * - "tech-chips":  one merged row of chips (languages → models → the rest), then description
 */
export type ChipLayout = "ingredients" | "model-chips" | "tech-chips";

export interface CardVariantDef {
	surface: CardSurface;
	layout: ChipLayout;
	/** Name shown in the Card Lab. */
	name: string;
}

export const CARD_VARIANTS = {
	"paper-recipe": { surface: "paper", layout: "ingredients", name: "Paper · ingredients" },
	"paper-model-chips": { surface: "paper", layout: "model-chips", name: "Paper · model chips" },
	"paper-tech-chips": { surface: "paper", layout: "tech-chips", name: "Paper · merged chips" },
	"glass-recipe": { surface: "glass", layout: "ingredients", name: "Glass · ingredients" },
	"glass-model-chips": { surface: "glass", layout: "model-chips", name: "Glass · model chips" },
	"glass-tech-chips": { surface: "glass", layout: "tech-chips", name: "Glass · merged chips" },
} as const satisfies Record<string, CardVariantDef>;

export type CardVariant = keyof typeof CARD_VARIANTS;
