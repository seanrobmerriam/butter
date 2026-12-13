import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardAction() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="col-start-2 row-span-2 row-start-1 self-start justify-self-end" data-slot="card-action">
			{slots.default?.()}
		</div>
	);
}
