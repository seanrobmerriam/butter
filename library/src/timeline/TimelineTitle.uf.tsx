import { defineSlots, type Element } from "@uxfront/unframework";

export default function TimelineTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<h3 class="text-sm font-medium leading-snug" data-timeline-title>
			{slots.default?.()}
		</h3>
	);
}
