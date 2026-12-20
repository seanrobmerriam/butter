import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { moveTabFocus } from "./keys";
import { TabsContextKey, type TabsContext } from "./Tabs.uf.tsx";

export interface TabsListProps {
	/** `default` sets the tabs in a muted pill; `line` underlines the selected tab. */
	variant?: "default" | "line";
}

// Arrow keys (Left and Right, or Up and Down when vertical), Home and End move between the tabs
// and select the one they reach.
export default function TabsList({ variant = "default" }: TabsListProps) {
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
				"group/tabs-list relative inline-flex w-fit text-muted-foreground",
				"data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=horizontal]:items-center",
				variant === "line" ? "gap-1 border-input data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-e" : "gap-1 rounded-lg bg-muted p-1",
			]}
			data-slot="tabs-list"
			data-variant={variant}
			data-orientation={vertical.value ? "vertical" : "horizontal"}
			onKeydown={(event) => {
				if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) event.preventDefault();
				moveTabFocus(event.currentTarget, event.key);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
