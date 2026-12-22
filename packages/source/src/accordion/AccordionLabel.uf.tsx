import { defineSlots, type Element } from "@uxfront/unframework";

export default function AccordionLabel() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="block" data-slot="accordion-label">
			{slots.default?.()}
		</span>
	);
}
