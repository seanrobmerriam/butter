import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { toggleBase, toggleSizes, toggleVariants, type ToggleSize, type ToggleVariant } from "./styles";
import { ToggleGroupContextKey, ToggleGroupValueKey, type ToggleGroupContext } from "./ToggleGroup.uf.tsx";

export interface ToggleGroupItemProps {
	value: string;
	/** Defaults to the group's. */
	variant?: ToggleVariant;
	/** Defaults to the group's. */
	size?: ToggleSize;
	disabled?: boolean;
}

// Rounded corners and border overlap are handled by the ToggleGroup, which also passes its variant
// and size down through CSS.
export default function ToggleGroupItem({ value, variant, size, disabled = false }: ToggleGroupItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed((): string[] => []);
	const pressedValues = inject(ToggleGroupValueKey, none);
	const alone = computed((): ToggleGroupContext | undefined => undefined);
	const group = inject(ToggleGroupContextKey, alone);
	const pressed = computed(() => pressedValues.value.includes(value));
	return (
		<button
			type="button"
			data-slot="toggle-group-item"
			data-value={value}
			data-state={pressed.value ? "on" : "off"}
			data-variant={variant ?? group.value?.variant ?? "default"}
			data-size={size ?? group.value?.size ?? "default"}
			data-disabled={disabled || (group.value?.disabled ?? false) ? "" : undefined}
			aria-pressed={pressed.value ? "true" : "false"}
			disabled={disabled || (group.value?.disabled ?? false)}
			class={[
				toggleBase,
				toggleVariants[variant ?? group.value?.variant ?? "default"],
				toggleSizes[size ?? group.value?.size ?? "default"],
				"rounded-md",
			]}
		>
			{slots.default?.()}
		</button>
	);
}
