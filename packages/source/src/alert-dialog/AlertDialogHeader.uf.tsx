import { defineSlots, type Element } from "@uxfront/unframework";

export default function AlertDialogHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class="flex flex-col gap-2 p-6 text-center text-balance sm:text-start" data-slot="alert-dialog-header">{slots.default?.()}</div>;
}
