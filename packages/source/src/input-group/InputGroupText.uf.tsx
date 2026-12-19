import { defineSlots, type Element } from "@uxfront/unframework";

export default function InputGroupText() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="inline-flex items-center text-sm text-muted-foreground select-none" data-slot="input-group-text">
			{slots.default?.()}
		</span>
	);
}
