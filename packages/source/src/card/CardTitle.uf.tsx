import { defineSlots, type Element } from "@uxfront/unframework";

export interface CardTitleProps {
	/** Makes the title a heading of this level for screen readers. Without it, the title is plain text. */
	level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export default function CardTitle({ level }: CardTitleProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="leading-none font-semibold"
			data-slot="card-title"
			role={level ? "heading" : undefined}
			aria-level={level}
		>
			{slots.default?.()}
		</div>
	);
}
