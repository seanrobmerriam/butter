import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import { DialogIdsKey, DialogOpenKey } from "./Dialog.uf.tsx";

export interface DialogTriggerProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
	disabled?: boolean;
}

// A real button styled like Button, so the expanded state is on the control that takes focus.
export default function DialogTrigger({ variant = "outline", size = "default", disabled = false }: DialogTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DialogOpenKey, closed);
	const ids = inject(DialogIdsKey);
	return (
		<button
			type="button"
			class={buttonClasses(variant, size)}
			data-dialog-trigger
			data-slot="dialog-trigger"
			data-variant={variant}
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			data-state={open.value ? "open" : "closed"}
			disabled={disabled}
			aria-haspopup="dialog"
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={ids?.content}
		>
			{slots.default?.()}
		</button>
	);
}
