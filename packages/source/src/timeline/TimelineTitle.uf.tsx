import { defineSlots, type Element } from "@uxfront/unframework";

export interface TimelineTitleProps {
	/** Makes the title a heading of this level for screen readers. Without it, the title is plain text. */
	level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export default function TimelineTitle({ level }: TimelineTitleProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="text-sm font-medium leading-snug"
			data-slot="timeline-title"
			role={level ? "heading" : undefined}
			aria-level={level}
		>
			{slots.default?.()}
		</div>
	);
}
