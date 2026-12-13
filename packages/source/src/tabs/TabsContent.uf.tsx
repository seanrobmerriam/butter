import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { tabId } from "./url";
import { TabsContextKey, TabsValueKey, type TabsContext } from "./Tabs.uf.tsx";

export interface TabsContentProps {
	value: string;
}

export default function TabsContent({ value }: TabsContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed(() => "");
	const selected = inject(TabsValueKey, none);
	const alone = computed((): TabsContext | undefined => undefined);
	const tabs = inject(TabsContextKey, alone);
	const active = computed(() => selected.value === value);
	return (
		<div
			role="tabpanel"
			id={tabs.value ? tabId(tabs.value.idBase, "panel", value) : undefined}
			aria-labelledby={tabs.value ? tabId(tabs.value.idBase, "trigger", value) : undefined}
			tabindex="0"
			data-tabs-content
			data-value={value}
			data-state={active.value ? "active" : "inactive"}
			class={[
				"mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
				active.value ? null : "hidden",
			]}
		>
			{slots.default?.()}
		</div>
	);
}
