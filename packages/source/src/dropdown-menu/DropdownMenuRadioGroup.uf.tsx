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

export const DropdownMenuRadioValueKey: InjectionKey<ComputedRef<string>> = Symbol("butterui.dropdown-menu.radio-value");

export interface DropdownMenuRadioGroupProps {
	/** The item selected at first, when `v-model:value` isn't bound. */
	defaultValue?: string;
	/** Names the group for screen readers, when no DropdownMenuLabel above it does. */
	label?: string;
}

// Its DropdownMenuRadioItems pick `v-model:value`; the menu stays open.
export default function DropdownMenuRadioGroup({ defaultValue = "", label }: DropdownMenuRadioGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const value = defineModel<string>("value");
	const selected = computed(() => value.value ?? defaultValue);

	provide(DropdownMenuRadioValueKey, selected);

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
			data-slot="dropdown-menu-radio-group"
			data-value={selected.value}
			onClick={(event) => onClick(event)}
		>
			<div role="group" aria-label={label}>
				{slots.default?.()}
			</div>
		</div>
	);
}
