import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import { toggleBase, toggleSizes, toggleVariants, type ToggleSize, type ToggleVariant } from "./styles";

export interface ToggleProps {
	variant?: ToggleVariant;
	size?: ToggleSize;
	disabled?: boolean;
}

/** A two-state button (`v-model:pressed`). */
export default function Toggle({ variant = "default", size = "default", disabled = false }: ToggleProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const pressed = defineModel<boolean>("pressed", { default: false });
	return (
		<button
			type="button"
			data-slot="toggle"
			data-state={pressed.value ? "on" : "off"}
			data-variant={variant}
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			aria-pressed={pressed.value ? "true" : "false"}
			disabled={disabled}
			class={[toggleBase, toggleVariants[variant], toggleSizes[size], "rounded-md"]}
			onClick={() => (pressed.value = !pressed.value)}
		>
			{slots.default?.()}
		</button>
	);
}
