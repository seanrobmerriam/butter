import { defineSlots, type Element } from "@uxfront/unframework";

export interface EmptyTitleProps {
	/** Makes the title a heading of this level for screen readers. Without it, the title is plain text. */
	level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export default function EmptyTitle({ level }: EmptyTitleProps) {
	const slots = defineSlots<{ default?(): Element }>();
	// The text size comes from the Empty's size.
	return (
		<div class="font-medium" data-slot="empty-title" role={level ? "heading" : undefined} aria-level={level}>
			{slots.default?.()}
		</div>
	);
}
