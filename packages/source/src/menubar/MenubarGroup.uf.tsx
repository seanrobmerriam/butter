import { defineSlots, type Element } from "@uxfront/unframework";

export default function MenubarGroup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="group" data-slot="menubar-group">
			{slots.default?.()}
		</div>
	);
}
