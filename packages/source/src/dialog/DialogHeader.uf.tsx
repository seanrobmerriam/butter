import { defineSlots, type Element } from "@uxfront/unframework";

export default function DialogHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-col gap-1.5 pe-6 text-center sm:text-start" data-slot="dialog-header">
			{slots.default?.()}
		</div>
	);
}
