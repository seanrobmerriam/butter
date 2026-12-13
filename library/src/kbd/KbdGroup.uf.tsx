import { defineSlots, type Element } from "@uxfront/unframework";

export default function KbdGroup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="inline-flex items-center gap-1">
			{slots.default?.()}
		</span>
	);
}
