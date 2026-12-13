import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarMenu() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-col gap-0.5" data-sidebar-menu>
			{slots.default?.()}
		</div>
	);
}
