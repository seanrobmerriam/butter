import { defineSlots, type Element } from "@uxfront/unframework";

export default function TimelineDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<p class="text-sm text-muted-foreground" data-slot="timeline-description">
			{slots.default?.()}
		</p>
	);
}
