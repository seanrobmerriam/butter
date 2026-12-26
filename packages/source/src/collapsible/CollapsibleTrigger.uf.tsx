import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import { CollapsibleContentIdKey, CollapsibleDisabledKey, CollapsibleOpenKey } from "./Collapsible.uf.tsx";

export interface CollapsibleTriggerProps {
	/** Button's variants (default: ghost). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
}

// A real button styled like Button, so the expanded state is on the control that takes focus.
export default function CollapsibleTrigger({ variant = "ghost", size = "default" }: CollapsibleTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(CollapsibleOpenKey, closed);
	const disabled = inject(CollapsibleDisabledKey, closed);
	const contentId = inject(CollapsibleContentIdKey);
	return (
		<button
			type="button"
			class={buttonClasses(variant, size)}
			data-slot="collapsible-trigger"
			data-variant={variant}
			data-size={size}
			data-state={open.value ? "open" : "closed"}
			disabled={disabled.value}
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={contentId}
		>
			{slots.default?.()}
		</button>
	);
}
