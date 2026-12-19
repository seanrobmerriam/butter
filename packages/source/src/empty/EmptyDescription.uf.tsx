import { defineSlots, type Element } from "@uxfront/unframework";

export default function EmptyDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	// The text size comes from the Empty's size.
	return (
		<div class="max-w-sm text-balance text-muted-foreground" data-slot="empty-description">
			{slots.default?.()}
		</div>
	);
}
