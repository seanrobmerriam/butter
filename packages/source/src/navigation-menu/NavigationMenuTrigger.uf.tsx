import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon } from "../icon/icons";
import { NavigationMenuActiveKey } from "./NavigationMenu.uf.tsx";
import { NavigationMenuItemIdKey } from "./NavigationMenuItem.uf.tsx";

export default function NavigationMenuTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed((): string | null => null);
	const active = inject(NavigationMenuActiveKey, none);
	const item = inject(NavigationMenuItemIdKey, "");
	const open = computed(() => active.value !== null && active.value === item);
	return (
		<button
			type="button"
			class="group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground"
			data-navigation-menu-trigger
			data-slot="navigation-menu-trigger"
			data-state={open.value ? "open" : "closed"}
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={`${item}-content`}
		>
			{slots.default?.()}
			<HugeIcon icon={ArrowDown01Icon} class="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
		</button>
	);
}
