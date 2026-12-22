import { defineSlots, provide, useId, type Element, type InjectionKey } from "@uxfront/unframework";

export const NavigationMenuItemIdKey: InjectionKey<string> = Symbol("butterui.navigation-menu.item-id");

export default function NavigationMenuItem() {
	const slots = defineSlots<{ default?(): Element }>();
	const id = useId();
	provide(NavigationMenuItemIdKey, id);
	return (
		<div class="relative" data-navigation-menu-item data-slot="navigation-menu-item" data-item-id={id}>
			{slots.default?.()}
		</div>
	);
}
