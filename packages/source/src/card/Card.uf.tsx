import { defineSlots, type Element } from "@uxfront/unframework";

export type CardSize = "default" | "sm";

export interface CardProps {
	size?: CardSize;
}

export default function Card({ size = "default" }: CardProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="rounded-lg border bg-card text-card-foreground" data-slot="card" data-size={size}>
			{slots.default?.()}
		</div>
	);
}
