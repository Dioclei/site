import type { CardVariant } from "./components/cards/variants";
import type { ChipStyle, IconShape } from "./components/chips/chipStyles";

// Global site metadata, used in <head> tags and the sitemap.
// TODO: replace with your own name and description.
export const SITE_TITLE = "Portfolio";
export const SITE_DESCRIPTION = "Projects, experiments and writeups.";

// Top-bar tabs. Add an entry here to add a tab.
export const NAV_LINKS = [
	{ href: "/", label: "Home" },
	{ href: "/about", label: "About" },
	// Design lab (remove once the design is final)
	{ href: "/card-lab", label: "Card Lab" },
] as const;

// ── Project cards ─────────────────────────────────────────────────────────────
// Compare every option at /card-lab.

// Card design on the home page timeline (see src/components/cards/variants.ts):
// "paper-recipe" | "paper-model-chips" | "paper-tech-chips"
// "glass-recipe" | "glass-model-chips" | "glass-tech-chips"
export const PROJECT_CARD_VARIANT: CardVariant = "paper-tech-chips";

// Chip style for the "model-chips" layouts (see src/components/chips/chipStyles.ts):
// "orange" | "clear-orange" | "stamp" | "blue" | "frosted" | "clear-blue"
export const PROJECT_CHIP_STYLE: ChipStyle = "orange";

// Icon inside model chips on the "model-chips" layouts:
// "network" | "triangle" | "square" | "hexagon" | "circle" | "cube"
// | "hollow-triangle" | "hollow-square" | "hollow-hexagon" | "hollow-circle" | "hollow-cube"
export const PROJECT_CHIP_ICON: IconShape = "network";
