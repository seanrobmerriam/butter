import { defineSlots, type Element } from "@uxfront/unframework";

export default function AlertDialogFooter() {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class="flex flex-col-reverse gap-2 border-t px-6 py-4 sm:flex-row sm:justify-end" data-slot="alert-dialog-footer">{slots.default?.()}</div>;
}
