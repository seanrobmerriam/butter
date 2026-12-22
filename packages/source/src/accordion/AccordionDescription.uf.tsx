import { defineSlots, type Element } from "@uxfront/unframework";

export default function AccordionDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="block text-sm font-normal text-muted-foreground" data-slot="accordion-description">
			{slots.default?.()}
		</span>
	);
}
