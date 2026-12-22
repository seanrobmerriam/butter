import { defineSlots, type Element } from "@uxfront/unframework";

// Layout-neutral wrapper: any element inside closes the dialog on click. A wrapper (not a button)
// so composing `<DialogClose><Button /></DialogClose>` stays valid HTML.
export default function DialogClose() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span data-dialog-close data-slot="dialog-close" class="contents">
			{slots.default?.()}
		</span>
	);
}
