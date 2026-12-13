import { defineSlots, type Element } from "@uxfront/unframework";

export default function EmptyTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<h3 class="text-sm font-medium">
			{slots.default?.()}
		</h3>
	);
}
