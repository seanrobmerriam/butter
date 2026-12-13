import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";

export interface AlertDialogCancelProps {
	disabled?: boolean;
}

// Clicking it closes the dialog.
export default function AlertDialogCancel({ disabled = false }: AlertDialogCancelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button type="button" class={buttonClasses("outline", "sm")} disabled={disabled} data-alert-dialog-cancel>
			{slots.default?.()}
		</button>
	);
}
