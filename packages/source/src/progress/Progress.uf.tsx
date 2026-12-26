import "./Progress.css";

export type ProgressSize = "xs" | "sm" | "default" | "lg" | "xl";
export type ProgressVariant = "default" | "success" | "warning" | "destructive" | "info";

export interface ProgressProps {
	/** How far the task is, from 0 to `max`. Leave it out while that isn't known, and the bar slides back and forth. */
	value?: number;
	/** The value that means done. */
	max?: number;
	/** The bar's thickness. */
	size?: ProgressSize;
	/** The bar's colour. */
	variant?: ProgressVariant;
}

// 2, 4, 6, 8 and 12 pixels.
const sizeStyles: Record<ProgressSize, string> = {
	xs: "h-0.5",
	sm: "h-1",
	default: "h-1.5",
	lg: "h-2",
	xl: "h-3",
};

const variantStyles: Record<ProgressVariant, string> = {
	default: "bg-primary",
	success: "bg-success-foreground",
	warning: "bg-warning-foreground",
	destructive: "bg-destructive-foreground",
	info: "bg-info-foreground",
};

export default function Progress({ value, max = 100, size = "default", variant = "default" }: ProgressProps) {
	// The percentage is worked out in the template, not a computed, so Qwik sees a value that's
	// passed only later (a task that becomes measurable). The bar's width, not a transform, shows the value, so it fills from the start edge in
	// right-to-left pages too. Without a value, aria-valuenow is left out, which tells screen
	// readers the progress is indeterminate.
	return (
		<div
			class={["relative w-full overflow-hidden rounded-full bg-secondary", sizeStyles[size]]}
			role="progressbar"
			aria-valuenow={value}
			aria-valuemin="0"
			aria-valuemax={max}
			data-slot="progress"
			data-variant={variant}
			data-size={size}
			data-state={value === undefined ? "indeterminate" : value >= max ? "complete" : "loading"}
		>
			<div
				data-slot="progress-indicator"
				class={[
					"h-full rounded-full",
					variantStyles[variant],
					value === undefined ? "indeterminate w-2/5" : "transition-[width] duration-300 motion-reduce:transition-none",
				]}
				style={value === undefined ? undefined : { width: `${Math.min(Math.max((value / max) * 100, 0), 100)}%` }}
			/>
		</div>
	);
}
