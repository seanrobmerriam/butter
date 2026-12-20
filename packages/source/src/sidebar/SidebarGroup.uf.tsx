import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarGroup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-col gap-1" data-sidebar-group data-slot="sidebar-group">
			{slots.default?.()}
		</div>
	);
}
