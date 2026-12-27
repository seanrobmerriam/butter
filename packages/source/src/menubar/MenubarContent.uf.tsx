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
	start: "start-0",
	center: "left-1/2 -translate-x-1/2",
	end: "end-0",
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
				"absolute top-full z-50 w-max overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md outline-none data-[state=closed]:hidden",
				variant === "mega" ? "min-w-[18rem]" : "min-w-48",
				alignClasses[align],
			]}
			style={{ marginTop: `${sideOffset}px` }}
			data-menu-content
			data-slot="menubar-content"
			data-menu-id={menu}
			data-menubar-variant={variant}
			data-variant={variant}
			data-align={align}
			data-state={open.value ? "open" : "closed"}
			onKeydown={(event) => {
				if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) event.preventDefault();
				if (!event.ctrlKey && !event.metaKey && !event.altKey) moveMenuFocus(event.currentTarget, event.key, event.target);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
