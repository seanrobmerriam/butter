import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";

export interface AlertDialogCancelProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
	disabled?: boolean;
}

// Clicking it closes the dialog.
export default function AlertDialogCancel({ variant = "outline", size = "default", disabled = false }: AlertDialogCancelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button type="button" class={buttonClasses(variant, size)} disabled={disabled} data-alert-dialog-cancel data-slot="alert-dialog-cancel" data-variant={variant} data-size={size} data-disabled={disabled ? "" : undefined}>
			{slots.default?.()}
		</button>
	);
}
