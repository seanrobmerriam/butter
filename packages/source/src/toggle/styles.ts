export type ToggleVariant = "default" | "outline";
export type ToggleSize = "xs" | "sm" | "default" | "lg" | "xl";

export const toggleBase = [
	"inline-flex items-center justify-center font-medium cursor-pointer",
	"transition-colors",
	"hover:bg-muted hover:text-muted-foreground",
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
	"disabled:pointer-events-none disabled:opacity-50",
	"[&_svg]:pointer-events-none [&_svg]:shrink-0",
	// Pressed state: after hover, to take precedence
	"data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
].join(" ");

export const toggleVariants: Record<ToggleVariant, string> = {
	default: "bg-transparent",
	outline: "border border-input bg-transparent",
};

// Heights match Button's.
export const toggleSizes: Record<ToggleSize, string> = {
	xs: "h-7 min-w-7 px-1.5 gap-1.5 text-xs [&_svg]:size-3",
	sm: "h-8 min-w-8 px-2 gap-1.5 text-xs [&_svg]:size-3.5",
	default: "h-9 min-w-9 px-2.5 gap-2 text-sm [&_svg]:size-4",
	lg: "h-10 min-w-10 px-3 gap-2 text-base [&_svg]:size-5",
	xl: "h-11 min-w-11 px-3.5 gap-2.5 text-lg [&_svg]:size-6",
};

/**
 * A group's variant and size, reaching its items from the group itself, so items follow it where
 * there's no context to read it from (the Astro version renders each component on its own).
 */
export const groupVariants: Record<ToggleVariant, string> = {
	default: "",
	outline: "[&_[data-slot=toggle-group-item]]:border [&_[data-slot=toggle-group-item]]:border-input",
};

export const groupSizes: Record<ToggleSize, string> = {
	xs: "[&_[data-slot=toggle-group-item]]:h-7 [&_[data-slot=toggle-group-item]]:min-w-7 [&_[data-slot=toggle-group-item]]:px-1.5 [&_[data-slot=toggle-group-item]]:text-xs [&_[data-slot=toggle-group-item]_svg]:size-3",
	sm: "[&_[data-slot=toggle-group-item]]:h-8 [&_[data-slot=toggle-group-item]]:min-w-8 [&_[data-slot=toggle-group-item]]:px-2 [&_[data-slot=toggle-group-item]]:text-xs [&_[data-slot=toggle-group-item]_svg]:size-3.5",
	default: "",
	lg: "[&_[data-slot=toggle-group-item]]:h-10 [&_[data-slot=toggle-group-item]]:min-w-10 [&_[data-slot=toggle-group-item]]:px-3 [&_[data-slot=toggle-group-item]]:text-base [&_[data-slot=toggle-group-item]_svg]:size-5",
	xl: "[&_[data-slot=toggle-group-item]]:h-11 [&_[data-slot=toggle-group-item]]:min-w-11 [&_[data-slot=toggle-group-item]]:px-3.5 [&_[data-slot=toggle-group-item]]:text-lg [&_[data-slot=toggle-group-item]_svg]:size-6",
};

// Joins the items: inner corners square, and shared borders overlap by a pixel. Each rule is
// written twice: once for the group's children, and once for the element inside a child that is
// an Angular component host (`display: contents`).
export const groupJoined = {
	horizontal: [
		"flex-row items-center",
		"[&>*:not(:first-child):not(:last-child)]:rounded-none",
		"[&>[style*='display:_contents']:not(:first-child):not(:last-child)>*]:rounded-none",
		"[&>*:first-child:not(:last-child)]:rounded-e-none",
		"[&>[style*='display:_contents']:first-child:not(:last-child)>*]:rounded-e-none",
		"[&>*:last-child:not(:first-child)]:rounded-s-none",
		"[&>[style*='display:_contents']:last-child:not(:first-child)>*]:rounded-s-none",
		"[&>*:not(:first-child)]:-ms-px",
		"[&>[style*='display:_contents']:not(:first-child)>*]:-ms-px",
	].join(" "),
	vertical: [
		"flex-col items-stretch",
		"[&>*:not(:first-child):not(:last-child)]:rounded-none",
		"[&>[style*='display:_contents']:not(:first-child):not(:last-child)>*]:rounded-none",
		"[&>*:first-child:not(:last-child)]:rounded-b-none",
		"[&>[style*='display:_contents']:first-child:not(:last-child)>*]:rounded-b-none",
		"[&>*:last-child:not(:first-child)]:rounded-t-none",
		"[&>[style*='display:_contents']:last-child:not(:first-child)>*]:rounded-t-none",
		"[&>*:not(:first-child)]:-mt-px",
		"[&>[style*='display:_contents']:not(:first-child)>*]:-mt-px",
	].join(" "),
};
