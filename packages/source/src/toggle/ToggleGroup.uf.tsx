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
import type { ToggleSize, ToggleVariant } from "./styles";

export interface ToggleGroupContext {
	variant: ToggleVariant;
	size: ToggleSize;
	disabled: boolean;
}

export const ToggleGroupValueKey: InjectionKey<ComputedRef<string[]>> = Symbol("astroaccess.toggle-group.value");
export const ToggleGroupContextKey: InjectionKey<ComputedRef<ToggleGroupContext | undefined>> = Symbol("astroaccess.toggle-group.context");

export interface ToggleGroupProps {
	/** `single` presses at most one item; `multiple` any number. */
	type?: "single" | "multiple";
	variant?: ToggleVariant;
	size?: ToggleSize;
	orientation?: "horizontal" | "vertical";
	disabled?: boolean;
	/** The items pressed at first, when `v-model:value` isn't bound. */
	defaultValue?: string[];
}

// Joins the items: inner corners square, and shared borders overlap by a pixel.
const joined = {
	horizontal:
		"flex-row items-center [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-r-none [&>*:last-child:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:-ml-px",
	vertical:
		"flex-col items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-b-none [&>*:last-child:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:-mt-px",
};

const scope = "[data-toggle-group]";

export default function ToggleGroup({
	type = "single",
	variant = "default",
	size = "default",
	orientation = "horizontal",
	disabled = false,
	defaultValue = [],
}: ToggleGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	/** The pressed items' values; `single` holds at most one. */
	const value = defineModel<string[]>("value");
	const pressed = computed(() => value.value ?? defaultValue);

	provide(ToggleGroupValueKey, pressed);
	const context = computed((): ToggleGroupContext | undefined => ({ variant, size, disabled }));
	provide(ToggleGroupContextKey, context);

	function onClick(event: MouseEvent) {
		const item = ownTarget(event.target, event.currentTarget, "[data-toggle-group-item]", scope);
		const itemValue = item?.dataset["value"];
		if (itemValue === undefined || item?.hasAttribute("disabled")) return;
		const current = pressed.value;
		if (current.includes(itemValue)) value.value = current.filter((v) => v !== itemValue);
		else value.value = type === "single" ? [itemValue] : [...current, itemValue];
	}

	return (
		<div role="presentation" class="contents" onClick={(event) => onClick(event)}>
			<div
				role="group"
				data-toggle-group
				data-type={type}
				data-orientation={orientation}
				data-disabled={disabled ? "true" : undefined}
				class={["inline-flex", joined[orientation]]}
			>
				{slots.default?.()}
			</div>
		</div>
	);
}
