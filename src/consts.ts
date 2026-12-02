import type { CardVariant } from "./components/cards";
import type { ChipStyle, IconShape } from "./components/cards/chipStyles";

// Global site metadata, used in <head> tags and the sitemap.
// TODO: replace with your own name and description.
export const SITE_TITLE = "Portfolio";
export const SITE_DESCRIPTION = "Projects, experiments and writeups.";

// Top-bar tabs. Add an entry here to add a tab.
export const NAV_LINKS = [
	{ href: "/", label: "Home" },
	{ href: "/about", label: "About" },
	// Design-lab pages (remove once a design is picked)
	{ href: "/designs", label: "Card Lab" },
	{ href: "/design2", label: "Chip Lab" },
] as const;

// Timeline card design used on the home page.
// Compare options at /designs (1–5) and /design2 ("paper-tech", "glass-tech", "paper-chips", "glass-chips").
// Full list: src/components/cards/index.ts
export const PROJECT_CARD_VARIANT: CardVariant = 1;

// Model chip style for cards that show model chips ("paper-chips", "glass-chips").
// Options: "orange" | "clear-orange" | "stamp" | "blue" | "clear-blue" (see src/components/cards/chipStyles.ts)
export const PROJECT_CHIP_STYLE: ChipStyle = "orange";

// Icon inside each model chip: "network" | "triangle" | "square" | "hexagon" | "circle" | "cube"
// | "hollow-triangle" | "hollow-square" | "hollow-hexagon" | "hollow-circle" | "hollow-cube"
export const PROJECT_CHIP_ICON: IconShape = "network";
