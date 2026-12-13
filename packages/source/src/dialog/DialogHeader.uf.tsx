import { defineSlots, type Element } from "@uxfront/unframework";

export default function DialogHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class="flex flex-col space-y-1.5 text-center sm:text-left">{slots.default?.()}</div>;
}
