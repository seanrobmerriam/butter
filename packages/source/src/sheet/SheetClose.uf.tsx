import { defineSlots, type Element } from "@uxfront/unframework";

// Layout-neutral wrapper: any element inside closes the sheet on click. A wrapper (not a button)
// so composing `<SheetClose><Button /></SheetClose>` stays valid HTML.
export default function SheetClose() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span data-sheet-close data-slot="sheet-close" class="contents">
			{slots.default?.()}
		</span>
	);
}
