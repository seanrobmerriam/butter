import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="text-muted-foreground text-sm" data-slot="card-description">
			{slots.default?.()}
		</div>
	);
}
