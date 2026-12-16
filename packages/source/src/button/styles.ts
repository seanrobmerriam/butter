export type ButtonVariant =
	| "default"
	| "destructive"
	| "outline"
	| "secondary"
	| "ghost"
	| "link"
	| "success"
	| "warning"
	| "info"
	| "destructive-solid"
	| "success-solid"
	| "warning-solid"
	| "info-solid";

export type ButtonSize = "xs" | "sm" | "default" | "lg" | "xl";


export const baseStyles =
	"inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer";

export const variantStyles: Record<ButtonVariant, string> = {
	default: "bg-primary text-primary-foreground hover:bg-primary/90",
	destructive: "bg-destructive/10 text-destructive-foreground hover:bg-destructive/20",
	outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
	secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
	ghost: "hover:bg-accent hover:text-accent-foreground",
	link: "text-primary underline-offset-4 hover:underline",
	success: "bg-success/10 text-success-foreground hover:bg-success/20",
	warning: "bg-warning/10 text-warning-foreground hover:bg-warning/20",
	info: "bg-info/10 text-info-foreground hover:bg-info/20",
	// Solid fills: the tint's foreground colour becomes the fill, with background-coloured text.
	"destructive-solid": "bg-destructive-foreground text-background hover:bg-destructive-foreground/90",
	"success-solid": "bg-success-foreground text-background hover:bg-success-foreground/90",
	"warning-solid": "bg-warning-foreground text-background hover:bg-warning-foreground/90",
	"info-solid": "bg-info-foreground text-background hover:bg-info-foreground/90",
};

export const sizeStyles: Record<ButtonSize, string> = {
	xs: "h-7 px-2.5 gap-1.5 text-xs [&_svg]:size-3",
	sm: "h-8 px-3 gap-1.5 text-xs [&_svg]:size-3.5",
	default: "h-9 px-4 gap-2 text-sm [&_svg]:size-4",
	lg: "h-10 px-6 gap-2.5 text-base [&_svg]:size-5",
	xl: "h-11 px-8 gap-3 text-lg [&_svg]:size-6",
};

export const iconOnlySizeStyles: Record<ButtonSize, string> = {
	xs: "size-7 text-xs [&_svg]:size-3",
	sm: "size-8 text-xs [&_svg]:size-3.5",
	default: "size-9 text-sm [&_svg]:size-4",
	lg: "size-10 text-base [&_svg]:size-5",
	xl: "size-11 text-lg [&_svg]:size-6",
};

/** The link variant sits inline with text, so it has no height or padding. */
export const linkSizeStyles: Record<ButtonSize, string> = {
	xs: "gap-1.5 text-xs [&_svg]:size-3",
	sm: "gap-1.5 text-xs [&_svg]:size-3.5",
	default: "gap-2 text-sm [&_svg]:size-4",
	lg: "gap-2.5 text-base [&_svg]:size-5",
	xl: "gap-3 text-lg [&_svg]:size-6",
};

export const radiusStyles: Record<ButtonSize, string> = {
	xs: "rounded-sm",
	sm: "rounded-md",
	default: "rounded-md",
	lg: "rounded-md",
	xl: "rounded-lg",
};

/** The classes of a Button with these props, for elements that look like one. */
export function buttonClasses(
	variant: ButtonVariant = "default",
	size: ButtonSize = "default",
	iconOnly = false,
	pill = false,
): string {
	// A string rather than an array: Angular's output joins a class list with spaces, which would
	// put commas inside a nested array.
	return [
		baseStyles,
		variantStyles[variant],
		iconOnly ? iconOnlySizeStyles[size] : variant === "link" ? linkSizeStyles[size] : sizeStyles[size],
		pill ? "rounded-full" : radiusStyles[size],
	].join(" ");
}
