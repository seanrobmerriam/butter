import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarMenuItem() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div data-sidebar-menu-item>
			{slots.default?.()}
		</div>
	);
}
