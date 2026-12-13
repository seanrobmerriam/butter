import { defineSlots, type Element } from "@uxfront/unframework";

export default function MenubarGroup() {
	const slots = defineSlots<{ default?(): Element }>();
	return <div role="group">{slots.default?.()}</div>;
}
