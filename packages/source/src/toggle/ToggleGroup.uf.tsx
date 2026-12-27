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
import { groupJoined, groupSizes, groupVariants, type ToggleSize, type ToggleVariant } from "./styles";

export interface ToggleGroupContext {
	variant: ToggleVariant;
	size: ToggleSize;
	disabled: boolean;
}

export const ToggleGroupValueKey: InjectionKey<ComputedRef<string[]>> = Symbol("butterui.toggle-group.value");
export const ToggleGroupContextKey: InjectionKey<ComputedRef<ToggleGroupContext | undefined>> = Symbol("butterui.toggle-group.context");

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

const scope = '[data-slot="toggle-group"]';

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
		const item = ownTarget(event.target, event.currentTarget, '[data-slot="toggle-group-item"]', scope);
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
				data-slot="toggle-group"
				data-type={type}
				data-value={JSON.stringify(pressed.value)}
				data-orientation={orientation}
				data-variant={variant}
				data-size={size}
				data-disabled={disabled ? "true" : undefined}
				class={["inline-flex", groupJoined[orientation], groupVariants[variant], groupSizes[size]]}
			>
				{slots.default?.()}
			</div>
		</div>
	);
}
