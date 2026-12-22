import { defineSlots, type Element } from "@uxfront/unframework";

// A <div> rather than a <ul>: its items are components, whose host element Angular puts
// between a list and its items.
export default function NavigationMenuList() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex flex-1 items-center justify-center gap-1" data-navigation-menu-list data-slot="navigation-menu-list">
			{slots.default?.()}
		</div>
	);
}
