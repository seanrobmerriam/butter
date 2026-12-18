import { defineSlots, type Element } from "@uxfront/unframework";

export type CardSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface CardProps {
	/** Sets the card's padding and the gap between its parts. */
	size?: CardSize;
}

// Each size sets --card-p, the padding around the card's parts. The card uses it for its top and
// bottom padding and the gap between parts, and each part uses it for its side padding, so any mix
// of parts (a card without a header, say) is spaced evenly.
const sizeStyles: Record<CardSize, string> = {
	xs: "[--card-p:--spacing(3)]",
	sm: "[--card-p:--spacing(4)]",
	default: "[--card-p:--spacing(6)]",
	lg: "[--card-p:--spacing(8)]",
	xl: "[--card-p:--spacing(10)]",
};

export default function Card({ size = "default" }: CardProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class={[
				"flex flex-col gap-(--card-p) rounded-lg border border-border bg-card py-(--card-p) text-card-foreground",
				sizeStyles[size],
			]}
			data-slot="card"
			data-size={size}
		>
			{slots.default?.()}
		</div>
	);
}
