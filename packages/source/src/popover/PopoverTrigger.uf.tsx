import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import { PopoverIdKey, PopoverOpenKey } from "./Popover.uf.tsx";

export interface PopoverTriggerProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
	disabled?: boolean;
}

// A real button styled like Button, so the expanded state is on the control that takes focus.
export default function PopoverTrigger({ variant = "outline", size = "default", disabled = false }: PopoverTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(PopoverOpenKey, closed);
	const id = inject(PopoverIdKey);
	return (
		<button
			type="button"
			id={id ? `${id}-trigger` : undefined}
			class={buttonClasses(variant, size)}
			data-popover-trigger
			data-slot="popover-trigger"
			data-variant={variant}
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			data-state={open.value ? "open" : "closed"}
			disabled={disabled}
			aria-haspopup="dialog"
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={id ? `${id}-content` : undefined}
		>
			{slots.default?.()}
		</button>
	);
}
