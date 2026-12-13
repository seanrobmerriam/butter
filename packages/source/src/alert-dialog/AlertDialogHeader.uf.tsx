import { defineSlots, type Element } from "@uxfront/unframework";

export default function AlertDialogHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class="flex flex-col gap-2 text-center sm:text-left p-6">{slots.default?.()}</div>;
}
