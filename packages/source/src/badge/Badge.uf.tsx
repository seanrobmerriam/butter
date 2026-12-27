import { defineSlots, type Element } from "@uxfront/unframework";

export type BadgeVariant =
	| "default"
	| "secondary"
	| "outline"
	| "destructive"
	| "success"
	| "warning"
	| "info"
	| "destructive-solid"
	| "success-solid"
	| "warning-solid"
	| "info-solid";

export type BadgeSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface BadgeProps {
	variant?: BadgeVariant;
	size?: BadgeSize;
	/** Rounds the badge's ends fully. */
	pill?: boolean;
	/** Renders the badge as a link. */
	href?: string;
}

const baseStyles = [
	"inline-flex items-center whitespace-nowrap font-medium transition-colors",
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
	"[&_svg]:pointer-events-none [&_svg]:shrink-0",
	"[&>[data-icon=inline-start]]:order-first [&>[data-icon=inline-end]]:order-last",
].join(" ");

const variantStyles: Record<BadgeVariant, string> = {
	default: "bg-primary text-primary-foreground",
	secondary: "bg-secondary text-secondary-foreground",
	outline: "border border-input bg-transparent text-foreground",
	destructive: "bg-destructive/10 text-destructive-foreground",
	success: "bg-success/10 text-success-foreground",
	warning: "bg-warning/10 text-warning-foreground",
	info: "bg-info/10 text-info-foreground",
	// Solid fills, as on Button: the tint's foreground colour becomes the fill.
	"destructive-solid": "bg-destructive-foreground text-background",
	"success-solid": "bg-success-foreground text-background",
	"warning-solid": "bg-warning-foreground text-background",
	"info-solid": "bg-info-foreground text-background",
};

// Only a badge with `href` is interactive, so only it changes on hover.
const hoverStyles: Record<BadgeVariant, string> = {
	default: "hover:bg-primary/80",
	secondary: "hover:bg-secondary/80",
	outline: "hover:bg-accent hover:text-accent-foreground",
	destructive: "hover:bg-destructive/20",
	success: "hover:bg-success/20",
	warning: "hover:bg-warning/20",
	info: "hover:bg-info/20",
	"destructive-solid": "hover:bg-destructive-foreground/90",
	"success-solid": "hover:bg-success-foreground/90",
	"warning-solid": "hover:bg-warning-foreground/90",
	"info-solid": "hover:bg-info-foreground/90",
};

const sizeStyles: Record<BadgeSize, string> = {
	xs: "h-4 px-1.5 gap-0.5 text-[10px] [&_svg]:size-2.5",
	sm: "h-4.5 px-2 gap-1 text-[11px] [&_svg]:size-3",
	default: "h-5 px-2.5 gap-1 text-xs [&_svg]:size-3",
	lg: "h-6 px-3 gap-1.5 text-sm [&_svg]:size-3.5",
	xl: "h-7 px-3.5 gap-1.5 text-sm [&_svg]:size-4",
};

export default function Badge({ variant = "default", size = "default", pill = false, href }: BadgeProps) {
	const slots = defineSlots<{ default?(): Element }>();
	// A <span> rather than a <div>, so a badge can sit inside a paragraph.
	return (
		<component
			is={href ? "a" : "span"}
			href={href}
			class={[
				baseStyles,
				variantStyles[variant],
				href ? hoverStyles[variant] : null,
				sizeStyles[size],
				pill ? "rounded-full" : "rounded-sm",
			]}
			data-slot="badge"
			data-variant={variant}
			data-size={size}
			data-pill={pill ? "" : undefined}
		>
			{slots.default?.()}
		</component>
	);
}
