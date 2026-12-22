import { defineSlots, type Element } from "@uxfront/unframework";

export default function SheetFooter() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end" data-slot="sheet-footer">
			{slots.default?.()}
		</div>
	);
}
