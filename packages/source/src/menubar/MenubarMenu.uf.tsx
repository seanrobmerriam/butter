import { defineSlots, provide, useId, type Element, type InjectionKey } from "@uxfront/unframework";

export const MenubarMenuIdKey: InjectionKey<string> = Symbol("butterui.menubar.menu-id");

export default function MenubarMenu() {
	const slots = defineSlots<{ default?(): Element }>();
	const id = useId();
	provide(MenubarMenuIdKey, id);
	return (
		<div role="none" class="relative" data-menubar-menu data-slot="menubar-menu" data-menu-id={id}>
			{slots.default?.()}
		</div>
	);
}
