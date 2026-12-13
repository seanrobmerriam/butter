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

export const MenubarRadioValueKey: InjectionKey<ComputedRef<string>> = Symbol("astroaccess.menubar.radio-value");

export interface MenubarRadioGroupProps {
	/** The item selected at first, when `v-model:value` isn't bound. */
	defaultValue?: string;
}

// Its MenubarRadioItems pick `v-model:value`; the menu stays open.
export default function MenubarRadioGroup({ defaultValue = "" }: MenubarRadioGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const value = defineModel<string>("value");
	const selected = computed(() => value.value ?? defaultValue);

	provide(MenubarRadioValueKey, selected);

	function onClick(event: MouseEvent) {
		const item = ownTarget(event.target, event.currentTarget, "[data-menu-radio-item]", "[data-menu-radio-group]");
		const next = item?.dataset["value"];
		if (next !== undefined && !item?.hasAttribute("data-disabled")) value.value = next;
	}

	return (
		<div role="presentation" class="contents" data-menu-radio-group onClick={(event) => onClick(event)}>
			<div role="group">{slots.default?.()}</div>
		</div>
	);
}
