export type ToggleVariant = "default" | "outline";
export type ToggleSize = "sm" | "default" | "lg";

export const toggleBase = [
	"inline-flex items-center justify-center gap-2 text-sm font-medium",
	"ring-offset-background transition-colors",
	"hover:bg-muted hover:text-muted-foreground",
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
	"disabled:pointer-events-none disabled:opacity-50",
	"[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
	// Pressed state - must come after hover to take precedence
	"data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
].join(" ");

export const toggleVariants: Record<ToggleVariant, string> = {
	default: "border border-input bg-transparent",
	outline: "border border-input bg-transparent",
};

export const toggleSizes: Record<ToggleSize, string> = {
	sm: "h-8 px-2 min-w-8",
	default: "h-9 px-2.5 min-w-9",
	lg: "h-10 px-3 min-w-10",
};
