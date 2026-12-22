import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarFooter() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-col gap-2 p-4" data-sidebar-footer data-slot="sidebar-footer">
			{slots.default?.()}
		</div>
	);
}
