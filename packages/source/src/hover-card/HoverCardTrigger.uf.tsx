import { defineSlots, type Element } from "@uxfront/unframework";

export default function HoverCardTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="cursor-pointer" data-hover-card-trigger data-slot="hover-card-trigger">
			{slots.default?.()}
		</span>
	);
}
