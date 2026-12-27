import { defineSlots, type Element } from "@uxfront/unframework";

export type AlertVariant =
	| "default"
	| "destructive"
	| "success"
	| "warning"
	| "info"
	| "destructive-solid"
	| "success-solid"
	| "warning-solid"
	| "info-solid";

export interface AlertProps {
	variant?: AlertVariant;
	/**
	 * Gives the alert "role="alert"", so screen readers read it out as soon as it appears. Use it for
	 * an alert that shows up in response to something, not for text that's on the page from the start.
	 */
	announce?: boolean;
}

// Classes are written out in full so Tailwind can find them.
const variantStyles: Record<AlertVariant, string> = {
	default: "bg-muted/80 text-foreground",
	destructive: "bg-destructive/5 text-foreground [&_[data-slot=alert-icon]]:text-destructive-foreground",
	success: "bg-success/5 text-foreground [&_[data-slot=alert-icon]]:text-success-foreground",
	warning: "bg-warning/5 text-foreground [&_[data-slot=alert-icon]]:text-warning-foreground",
	info: "bg-info/5 text-foreground [&_[data-slot=alert-icon]]:text-info-foreground",
	"destructive-solid": "bg-destructive-foreground text-background [&_[data-slot=alert-description]]:text-background/85",
	"success-solid": "bg-success-foreground text-background [&_[data-slot=alert-description]]:text-background/85",
	"warning-solid": "bg-warning-foreground text-background [&_[data-slot=alert-description]]:text-background/85",
	"info-solid": "bg-info-foreground text-background [&_[data-slot=alert-description]]:text-background/85",
};

export default function Alert({ variant = "default", announce = false }: AlertProps) {
	const slots = defineSlots<{ icon?(): Element; default?(): Element }>();
	// The icon sits in its own column beside the title and description. Its wrapper hides itself
	// when the "icon" slot is empty, so an alert without one has no gap.
	return (
		<div
			role={announce ? "alert" : undefined}
			class={["flex w-full gap-3 rounded-lg p-4", variantStyles[variant]]}
			data-slot="alert"
			data-variant={variant}
		>
			<span data-slot="alert-icon" class="flex h-5 shrink-0 items-center empty:hidden [&_svg]:size-4">
				{slots.icon?.()}
			</span>
			<div class="min-w-0 flex-1">{slots.default?.()}</div>
		</div>
	);
}
