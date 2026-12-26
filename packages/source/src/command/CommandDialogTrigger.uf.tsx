import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog.uf.tsx";

export interface CommandDialogTriggerProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
	disabled?: boolean;
}

// A real button styled like Button, so the expanded state is on the control that takes focus.
export default function CommandDialogTrigger({ variant = "outline", size = "default", disabled = false }: CommandDialogTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(CommandDialogOpenKey, closed);
	const ids = inject(CommandDialogIdsKey);
	return (
		<button
			type="button"
			class={buttonClasses(variant, size)}
			data-command-dialog-trigger
			data-slot="command-dialog-trigger"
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
