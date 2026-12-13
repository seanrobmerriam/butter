import { defineSlots, type Element } from "@uxfront/unframework";

export default function AlertDialogFooter() {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class="flex flex-wrap gap-2 justify-center lg:justify-end border-t px-6 py-4">{slots.default?.()}</div>;
}
