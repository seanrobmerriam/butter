import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { moveMenuFocus } from "../lib/menu";
import { MenubarActiveKey } from "./Menubar.uf.tsx";
import { MenubarMenuIdKey } from "./MenubarMenu.uf.tsx";

export type MenubarContentAlign = "start" | "center" | "end";

export interface MenubarContentProps {
	align?: MenubarContentAlign;
	/** Pixels between the trigger and the menu. */
	sideOffset?: number;
	/** `mega` is a wide panel of MenubarMegaItems. */
	variant?: "default" | "mega";
}

const alignClasses: Record<MenubarContentAlign, string> = {
	start: "left-0",
	center: "left-1/2 -translate-x-1/2",
	end: "right-0",
};

export default function MenubarContent({ align = "start", sideOffset = 4, variant = "default" }: MenubarContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed((): string | null => null);
	const active = inject(MenubarActiveKey, none);
	const menu = inject(MenubarMenuIdKey, "");
	const open = computed(() => active.value !== null && active.value === menu);
	return (
		<div
			id={`${menu}-content`}
			role="menu"
			tabindex="-1"
			class={[
				"absolute top-full z-50 overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
				variant === "mega" ? "min-w-[18rem]" : "min-w-48",
				alignClasses[align],
				open.value ? null : "hidden",
			]}
			style={{ marginTop: `${sideOffset}px` }}
			data-menu-content
			data-menu-id={menu}
			data-menubar-variant={variant}
			data-state={open.value ? "open" : "closed"}
			onKeydown={(event) => {
				if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") event.preventDefault();
				moveMenuFocus(event.currentTarget, event.key, event.target);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
