import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-col gap-2 p-4" data-sidebar-header>
			{slots.default?.()}
		</div>
	);
}
