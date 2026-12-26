import { defineSlots, type Element } from "@uxfront/unframework";

export default function EmptyContent() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-col items-center gap-2 sm:flex-row" data-slot="empty-content">
			{slots.default?.()}
		</div>
	);
}
