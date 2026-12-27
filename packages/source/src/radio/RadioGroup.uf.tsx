import {
	computed,
	defineModel,
	defineSlots,
	provide,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";

export interface RadioGroupContext {
	name: string;
	disabled: boolean;
}

export const RadioGroupValueKey: InjectionKey<ComputedRef<string>> = Symbol("butterui.radio-group.value");
export const RadioGroupContextKey: InjectionKey<ComputedRef<RadioGroupContext | undefined>> = Symbol("butterui.radio-group.context");

export interface RadioGroupProps {
	name: string;
	/** The option checked at first, when `v-model:value` isn't bound. */
	defaultValue?: string;
	disabled?: boolean;
	required?: boolean;
	orientation?: "horizontal" | "vertical";
}

/**
 * Native radio buttons sharing a `name`, so the browser gives them arrow-key navigation. The
 * checked value is `v-model:value`, updated from the radios' change events.
 */
export default function RadioGroup({
	name,
	defaultValue = "",
	disabled = false,
	required = false,
	orientation = "vertical",
}: RadioGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const value = defineModel<string>("value");
	const checked = computed(() => value.value ?? defaultValue);

	provide(RadioGroupValueKey, checked);
	const context = computed((): RadioGroupContext | undefined => ({ name, disabled }));
	provide(RadioGroupContextKey, context);

	function onChange(event: Event) {
		const target = event.target;
		if (target instanceof HTMLInputElement && target.type === "radio" && target.name === name) value.value = target.value;
	}

	return (
		<div
			role="radiogroup"
			aria-required={required ? "true" : undefined}
			aria-orientation={orientation}
			data-slot="radio-group"
			data-orientation={orientation}
			data-name={name}
			data-value={checked.value}
			data-disabled={disabled ? "true" : undefined}
			class={["grid gap-2", orientation === "horizontal" ? "grid-flow-col auto-cols-max" : null]}
			onChange={(event) => onChange(event)}
		>
			{slots.default?.()}
		</div>
	);
}
