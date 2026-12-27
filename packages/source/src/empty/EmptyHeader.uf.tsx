import { defineSlots, type Element } from "@uxfront/unframework";

export default function EmptyHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-col items-center gap-1.5" data-slot="empty-header">
			{slots.default?.()}
		</div>
	);
}
