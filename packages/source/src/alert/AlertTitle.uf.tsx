import { defineSlots, type Element } from "@uxfront/unframework";

export interface AlertTitleProps {
	/** Makes the title a heading of this level for screen readers. Without it, the title is plain text. */
	level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export default function AlertTitle({ level }: AlertTitleProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="font-medium leading-5 tracking-tight"
			data-slot="alert-title"
			role={level ? "heading" : undefined}
			aria-level={level}
		>
			{slots.default?.()}
		</div>
	);
}
