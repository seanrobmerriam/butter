import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { tabId } from "./url";
import { TabsContextKey, TabsValueKey, type TabsContext } from "./Tabs.uf.tsx";

export interface TabsTriggerProps {
	value: string;
	disabled?: boolean;
}

// The pill (default) list raises the selected tab; the line list underlines it.
const triggerClasses = [
	"relative inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3",
	"text-sm font-medium text-muted-foreground outline-none transition-[color,background-color,box-shadow] duration-200 motion-reduce:transition-none",
	"hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
	"disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
	"data-[state=active]:text-foreground data-[orientation=vertical]:justify-start",
	"group-data-[variant=default]/tabs-list:data-[state=active]:bg-background group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm",
	"group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:after:absolute group-data-[variant=line]/tabs-list:after:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:after:bg-foreground",
	"group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:after:inset-x-0 group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:after:-bottom-px group-data-[variant=line]/tabs-list:data-[orientation=horizontal]:after:h-0.5",
	"group-data-[variant=line]/tabs-list:data-[orientation=vertical]:after:inset-y-0 group-data-[variant=line]/tabs-list:data-[orientation=vertical]:after:-end-px group-data-[variant=line]/tabs-list:data-[orientation=vertical]:after:w-0.5",
].join(" ");

export default function TabsTrigger({ value, disabled = false }: TabsTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed(() => "");
	const selected = inject(TabsValueKey, none);
	const alone = computed((): TabsContext | undefined => undefined);
	const tabs = inject(TabsContextKey, alone);
	const active = computed(() => selected.value === value);
	return (
		<button
			type="button"
			role="tab"
			id={tabs.value ? tabId(tabs.value.idBase, "trigger", value) : undefined}
			aria-controls={tabs.value ? tabId(tabs.value.idBase, "panel", value) : undefined}
			aria-selected={active.value ? "true" : "false"}
			tabindex={active.value ? 0 : -1}
			disabled={disabled}
			data-slot="tabs-trigger"
			data-value={value}
			data-state={active.value ? "active" : "inactive"}
			data-orientation={tabs.value?.orientation}
			data-disabled={disabled ? "" : undefined}
			class={triggerClasses}
		>
			{slots.default?.()}
		</button>
	);
}
