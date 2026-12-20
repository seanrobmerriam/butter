import { defineSlots, type Element } from "@uxfront/unframework";

export default function SheetHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-col gap-1.5 pe-6 text-center sm:text-start" data-slot="sheet-header">
			{slots.default?.()}
		</div>
	);
}
