import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardContent() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="px-(--card-p)" data-slot="card-content">
			{slots.default?.()}
		</div>
	);
}
