import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarContent() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-1 flex-col gap-4 overflow-y-auto p-4" data-sidebar-content data-slot="sidebar-content">
			{slots.default?.()}
		</div>
	);
}
