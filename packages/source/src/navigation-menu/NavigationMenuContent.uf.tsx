import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { NavigationMenuActiveKey } from "./NavigationMenu.uf.tsx";
import { NavigationMenuItemIdKey } from "./NavigationMenuItem.uf.tsx";

export type NavigationMenuContentAlign = "start" | "center" | "end";

export interface NavigationMenuContentProps {
	align?: NavigationMenuContentAlign;
}

const alignClasses: Record<NavigationMenuContentAlign, string> = {
	start: "start-0",
	center: "left-1/2 -translate-x-1/2",
	end: "end-0",
};

export default function NavigationMenuContent({ align = "start" }: NavigationMenuContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed((): string | null => null);
	const active = inject(NavigationMenuActiveKey, none);
	const item = inject(NavigationMenuItemIdKey, "");
	const open = computed(() => active.value !== null && active.value === item);
	return (
		<div
			id={`${item}-content`}
			class={[
				"absolute top-full z-50 mt-1.5 w-max rounded-md border bg-popover p-2 text-popover-foreground shadow-md data-[state=closed]:hidden",
				alignClasses[align],
			]}
			data-navigation-menu-content
			data-slot="navigation-menu-content"
			data-align={align}
			data-state={open.value ? "open" : "closed"}
		>
			{slots.default?.()}
		</div>
	);
}
