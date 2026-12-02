// Registry of every timeline card design.
// Compare them at /designs (1–5) and /design2 (paper + glass with model chips).
import PaperRecipeCard from "./PaperRecipeCard.astro";
import GlassRecipeCard from "./GlassRecipeCard.astro";
import IndexCard from "./IndexCard.astro";
import MenuCard from "./MenuCard.astro";
import FactsLabel from "./FactsLabel.astro";
import PaperModelChips from "./PaperModelChips.astro";
import GlassModelChips from "./GlassModelChips.astro";
import PaperTechChips from "./PaperTechChips.astro";
import GlassTechChips from "./GlassTechChips.astro";

export const CARDS = {
	// Round 1 (/designs)
	1: PaperRecipeCard,
	2: GlassRecipeCard,
	3: IndexCard,
	4: MenuCard,
	5: FactsLabel,
	// Round 2 (/design2): model chips under the title
	"paper-chips": PaperModelChips,
	"glass-chips": GlassModelChips,
	// Round 3 (/design2, top): one merged row — languages orange, models blue, rest frosted
	"paper-tech": PaperTechChips,
	"glass-tech": GlassTechChips,
} as const;

export type CardVariant = keyof typeof CARDS;
