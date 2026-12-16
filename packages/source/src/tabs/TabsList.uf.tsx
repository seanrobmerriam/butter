import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { moveTabFocus } from "./keys";
import { TabsContextKey, type TabsContext } from "./Tabs.uf.tsx";

// Arrow keys, Home and End move between the tabs and select the one they reach.
export default function TabsList() {
	const slots = defineSlots<{ default?(): Element }>();
	const alone = computed((): TabsContext | undefined => undefined);
	const tabs = inject(TabsContextKey, alone);
	const vertical = computed(() => tabs.value?.orientation === "vertical");
	return (
		<div
			role="tablist"
			tabindex="-1"
			aria-orientation={vertical.value ? "vertical" : "horizontal"}
			class={[
				"relative flex rounded-lg bg-muted p-1 text-muted-foreground gap-1",
				vertical.value ? "flex-col h-auto w-full" : "w-fit h-10 items-center justify-center",
			]}
			data-tabs-list
			data-orientation={tabs.value?.orientation}
			onKeydown={(event) => {
				if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) event.preventDefault();
				moveTabFocus(event.currentTarget, event.key);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
