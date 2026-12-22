import {
	computed,
	defineModel,
	defineSlots,
	provide,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { ownTarget } from "../lib/dom";

export const ContextMenuRadioValueKey: InjectionKey<ComputedRef<string>> = Symbol("butterui.context-menu.radio-value");

export interface ContextMenuRadioGroupProps {
	/** The item selected at first, when `v-model:value` isn't bound. */
	defaultValue?: string;
	/** Names the group for screen readers, when no ContextMenuLabel above it does. */
	label?: string;
}

// Its ContextMenuRadioItems pick `v-model:value`; the menu stays open.
export default function ContextMenuRadioGroup({ defaultValue = "", label }: ContextMenuRadioGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const value = defineModel<string>("value");
	const selected = computed(() => value.value ?? defaultValue);

	provide(ContextMenuRadioValueKey, selected);

	function onClick(event: MouseEvent) {
		const item = ownTarget(event.target, event.currentTarget, "[data-menu-radio-item]", "[data-menu-radio-group]");
		const next = item?.dataset["value"];
		if (next !== undefined && !item?.hasAttribute("data-disabled")) value.value = next;
	}

	return (
		<div
			role="presentation"
			class="contents"
			data-menu-radio-group
			data-slot="context-menu-radio-group"
			data-value={selected.value}
			onClick={(event) => onClick(event)}
		>
			<div role="group" aria-label={label}>
				{slots.default?.()}
			</div>
		</div>
	);
}
