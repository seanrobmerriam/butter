import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";

export interface AlertDialogActionProps {
	variant?: "default" | "destructive";
	disabled?: boolean;
}

// Clicking it closes the dialog; listen with `onClick` to act on the choice.
export default function AlertDialogAction({ variant = "default", disabled = false }: AlertDialogActionProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button type="button" class={buttonClasses(variant, "sm")} disabled={disabled} data-alert-dialog-action>
			{slots.default?.()}
		</button>
	);
}
