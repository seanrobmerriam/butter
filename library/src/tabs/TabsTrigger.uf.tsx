import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { tabId } from "./url";
import { TabsContextKey, TabsValueKey, type TabsContext } from "./Tabs.uf.tsx";

export interface TabsTriggerProps {
	value: string;
	disabled?: boolean;
}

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
			data-tabs-trigger
			data-value={value}
			data-state={active.value ? "active" : "inactive"}
			data-orientation={tabs.value?.orientation}
			class={[
				"relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5",
				"text-sm font-medium text-muted-foreground ring-offset-background transition-all",
				"hover:text-foreground",
				"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
				"disabled:pointer-events-none disabled:opacity-50",
				"data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
				tabs.value?.orientation === "vertical" ? "w-full justify-start" : null,
			]}
		>
			{slots.default?.()}
		</button>
	);
}
