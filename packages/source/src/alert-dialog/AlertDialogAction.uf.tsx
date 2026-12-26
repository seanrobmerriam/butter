import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";

export interface AlertDialogActionProps {
	/** Button's variants; `destructive` for a choice that deletes or can't be undone. */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
	disabled?: boolean;
}

// Clicking it closes the dialog; listen with `onClick` to act on the choice.
export default function AlertDialogAction({ variant = "default", size = "default", disabled = false }: AlertDialogActionProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button type="button" class={buttonClasses(variant, size)} disabled={disabled} data-alert-dialog-action data-slot="alert-dialog-action" data-variant={variant} data-size={size} data-disabled={disabled ? "" : undefined}>
			{slots.default?.()}
		</button>
	);
}
