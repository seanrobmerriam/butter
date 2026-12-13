import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6 has-[data-slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 [&>[data-slot=card-action]]:self-center [[data-size=sm]_&]:p-4" data-slot="card-header">
			{slots.default?.()}
		</div>
	);
}
