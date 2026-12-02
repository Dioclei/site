// Model chip styles and icon shapes. Add a new entry here to try another look.
// All chips rest flush with the card (no shadow); hover highlights them and adds a slight lift shadow.

/** Shapes available for the small icon inside each model chip. */
export const ICON_SHAPES = [
	"network",
	"triangle",
	"square",
	"hexagon",
	"circle",
	"cube",
	"hollow-triangle",
	"hollow-square",
	"hollow-hexagon",
	"hollow-circle",
	"hollow-cube",
] as const;
export type IconShape = (typeof ICON_SHAPES)[number];

export interface ChipStyleDef {
	/** Human-readable name for the design lab page. */
	name: string;
	/** Classes for each chip. */
	chip: string;
	/** Classes for the small model icon inside the chip. */
	icon: string;
	/** Hover highlight for the chip (colour/glow only; size and position stay the same). */
	hover: string;
	/** Tilt chips slightly, like hand-pressed stamps. */
	tilt?: boolean;
}

export const CHIP_STYLES = {
	orange: {
		name: "Orange gradient",
		chip: "rounded-full bg-linear-to-r from-accent to-apricot px-3 py-1.25 text-xs font-semibold text-white",
		icon: "opacity-90",
		hover: "hover:brightness-110 hover:shadow-[0_6px_16px_-6px_rgb(251_185_138/0.6)]",
	},
	"clear-orange": {
		name: "Clear orange",
		chip: "rounded-full border border-accent/15 bg-linear-to-r from-accent/15 to-apricot/10 px-3 py-1.25 text-xs font-semibold text-accent-deep backdrop-blur-md",
		icon: "text-accent",
		// Flush with the card at rest; on hover a white tint behind the glass and a slight shadow lift it
		hover: "hover:bg-white/45 hover:shadow-[0_4px_12px_-4px_rgb(120_70_30/0.28)]",
	},
	stamp: {
		name: "Stamped",
		chip: "rounded-full border-[3px] border-double border-accent/75 px-2.5 py-0.75 text-xs font-semibold text-accent-deep",
		icon: "text-accent",
		hover: "", // no hover effect
	},
	blue: {
		name: "Blue gradient",
		chip: "rounded-full bg-linear-to-r from-blue to-sky px-3 py-1.25 text-xs font-semibold text-white",
		icon: "opacity-90",
		hover: "hover:brightness-110 hover:shadow-[0_6px_16px_-6px_rgb(156_192_242/0.6)]",
	},
	frosted: {
		name: "Frosted neutral",
		// Plain white frosted glass: used for supporting tech (databases, libraries, tools)
		chip: "rounded-full border border-line bg-white/45 px-3 py-1.25 text-xs font-semibold text-ink/75 backdrop-blur-md",
		icon: "text-muted",
		hover: "hover:bg-white/80", // brighten only, no shadow
	},
	"clear-blue": {
		name: "Clear blue",
		chip: "rounded-full border border-blue/15 bg-linear-to-r from-blue/15 to-sky/10 px-3 py-1.25 text-xs font-semibold text-blue-deep backdrop-blur-md",
		icon: "text-blue",
		// Flush with the card at rest; on hover a white tint behind the glass and a slight shadow lift it
		hover: "hover:bg-white/45 hover:shadow-[0_4px_12px_-4px_rgb(120_70_30/0.28)]",
	},
} as const satisfies Record<string, ChipStyleDef>;

export type ChipStyle = keyof typeof CHIP_STYLES;
