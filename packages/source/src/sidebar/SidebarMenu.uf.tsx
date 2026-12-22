import { defineSlots, type Element } from "@uxfront/unframework";

export default function SidebarMenu() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		// A list for screen readers; <div>s rather than <ul>/<li>, since Angular puts its component hosts between them.
		<div class="flex flex-col gap-0.5" role="list" data-sidebar-menu data-slot="sidebar-menu">
			{slots.default?.()}
		</div>
	);
}
