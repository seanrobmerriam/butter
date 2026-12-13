import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="leading-none font-semibold" data-slot="card-title">
			{slots.default?.()}
		</div>
	);
}
