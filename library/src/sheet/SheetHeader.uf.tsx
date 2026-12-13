import { defineSlots, type Element } from "@uxfront/unframework";

export default function SheetHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class="flex flex-col space-y-2 text-center sm:text-left">{slots.default?.()}</div>;
}
