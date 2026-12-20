import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarGroupLabel() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="px-2 py-1 text-xs font-medium text-sidebar-foreground/70" data-sidebar-group-label data-slot="sidebar-group-label">
			{slots.default?.()}
		</div>
	);
}
