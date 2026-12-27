import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import { clickTarget } from "../lib/dom";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu.uf.tsx";

export interface DropdownMenuTriggerProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
	/** Makes the button square, for a single icon. Give it an `aria-label`. */
	iconOnly?: boolean;
	disabled?: boolean;
}

// A real button styled like Button, so the expanded state is on the control that takes focus.
// ArrowDown opens the menu too, as it does in native menus.
export default function DropdownMenuTrigger({ variant = "outline", size = "default", iconOnly = false, disabled = false }: DropdownMenuTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DropdownMenuOpenKey, closed);
	const contentId = inject(DropdownMenuContentIdKey);
	return (
		<button
			type="button"
			class={buttonClasses(variant, size, iconOnly)}
			disabled={disabled}
			data-menu-trigger
			data-slot="dropdown-menu-trigger"
			data-variant={variant}
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			data-icon-only={iconOnly ? "" : undefined}
			data-state={open.value ? "open" : "closed"}
			aria-haspopup="menu"
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={contentId}
			onKeydown={(event) => {
				if (event.key === "ArrowDown") event.preventDefault();
				if (event.key === "ArrowDown" && !open.value) clickTarget(event.currentTarget);
			}}
		>
			{slots.default?.()}
		</button>
	);
}
