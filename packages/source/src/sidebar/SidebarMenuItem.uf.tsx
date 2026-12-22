import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarMenuItem() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="listitem" data-sidebar-menu-item data-slot="sidebar-menu-item">
			{slots.default?.()}
		</div>
	);
}
