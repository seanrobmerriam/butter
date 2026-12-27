import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog.uf.tsx";

export interface AlertDialogTriggerProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
	disabled?: boolean;
}

// A real button styled like Button, so the expanded state is on the control that takes focus.
export default function AlertDialogTrigger({ variant = "outline", size = "default", disabled = false }: AlertDialogTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(AlertDialogOpenKey, closed);
	const ids = inject(AlertDialogIdsKey);
	return (
		<button
			type="button"
			class={buttonClasses(variant, size)}
			data-alert-dialog-trigger
			data-slot="alert-dialog-trigger"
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
