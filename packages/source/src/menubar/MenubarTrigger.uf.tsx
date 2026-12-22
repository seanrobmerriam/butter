import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { MenubarActiveKey } from "./Menubar.uf.tsx";
import { MenubarMenuIdKey } from "./MenubarMenu.uf.tsx";

export default function MenubarTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed((): string | null => null);
	const active = inject(MenubarActiveKey, none);
	const menu = inject(MenubarMenuIdKey, "");
	const open = computed(() => active.value !== null && active.value === menu);
	return (
		<button
			type="button"
			role="menuitem"
			class="flex cursor-pointer select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground"
			data-menubar-trigger
			data-slot="menubar-trigger"
			data-menu-id={menu}
			data-state={open.value ? "open" : "closed"}
			aria-haspopup="menu"
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={`${menu}-content`}
		>
			{slots.default?.()}
		</button>
	);
}
