import {
	computed,
	defineModel,
	defineSlots,
	onMounted,
	provide,
	useId,
	watch,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { ownTarget } from "../lib/dom";
import { readSearchParam, writeSearchParam } from "./url";

export type TabsOrientation = "horizontal" | "vertical";

export interface TabsContext {
	/** Prefix of the trigger and panel ids, which add the tab's value. */
	idBase: string;
	orientation: TabsOrientation;
}

export const TabsValueKey: InjectionKey<ComputedRef<string>> = Symbol("astroaccess.tabs.value");
export const TabsContextKey: InjectionKey<ComputedRef<TabsContext | undefined>> = Symbol("astroaccess.tabs.context");

export interface TabsProps {
	/** The tab selected at first, when `v-model:value` isn't bound. */
	defaultValue?: string;
	orientation?: TabsOrientation;
	/**
	 * Sync the active tab with a URL search param of this name, so the
	 * selected tab survives reloads and can be shared as a link.
	 */
	syncKey?: string;
}

const scope = "[data-tabs]";

export default function Tabs({ defaultValue = "", orientation = "horizontal", syncKey }: TabsProps) {
	const slots = defineSlots<{ default?(): Element }>();
	/** The selected tab's value. */
	const value = defineModel<string>("value");
	const id = useId();
	const selected = computed(() => value.value ?? defaultValue);

	provide(TabsValueKey, selected);
	const context = computed((): TabsContext | undefined => ({ idBase: id, orientation }));
	provide(TabsContextKey, context);

	onMounted(() => {
		const fromUrl = syncKey ? readSearchParam(syncKey) : null;
		if (fromUrl) value.value = fromUrl;
	});
	watch(selected, (next) => {
		if (syncKey) writeSearchParam(syncKey, next);
	});

	function onClick(event: MouseEvent) {
		const trigger = ownTarget(event.target, event.currentTarget, "[data-tabs-trigger]", scope);
		const next = trigger?.dataset["value"];
		if (next !== undefined && !trigger?.hasAttribute("disabled")) value.value = next;
	}

	return (
		<div
			role="presentation"
			class={["w-full", orientation === "vertical" ? "grid grid-cols-1 lg:grid-cols-2 gap-4" : null]}
			data-tabs
			data-orientation={orientation}
			onClick={(event) => onClick(event)}
		>
			{slots.default?.()}
		</div>
	);
}
