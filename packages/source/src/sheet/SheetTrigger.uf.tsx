import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import { SheetIdsKey, SheetOpenKey } from "./Sheet.uf.tsx";

export interface SheetTriggerProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
	disabled?: boolean;
}

// A real button styled like Button, so the expanded state is on the control that takes focus.
export default function SheetTrigger({ variant = "outline", size = "default", disabled = false }: SheetTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(SheetOpenKey, closed);
	const ids = inject(SheetIdsKey);
	return (
		<button
			type="button"
			class={buttonClasses(variant, size)}
			data-sheet-trigger
			data-slot="sheet-trigger"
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
