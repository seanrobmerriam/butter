import { defineSlots, type Element } from "@uxfront/unframework";
import { destructiveItem, itemBase } from "../lib/menu-styles";

export interface DropdownMenuItemProps {
	/** Renders the item as a link. */
	href?: string;
	disabled?: boolean;
	destructive?: boolean;
	/** Indents the item to line up with checkbox and radio items. */
	inset?: boolean;
}

// Choosing it closes the menu; listen with `onClick` to act on it.
export default function DropdownMenuItem({ href, disabled = false, destructive = false, inset = false }: DropdownMenuItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<component
			is={href ? "a" : "button"}
			href={href}
			type={href ? undefined : "button"}
			disabled={href ? undefined : disabled}
			aria-disabled={href && disabled ? "true" : undefined}
			role="menuitem"
			tabindex="-1"
			data-menu-item
			data-slot="dropdown-menu-item"
			data-disabled={disabled ? "" : undefined}
			class={[itemBase, destructive ? destructiveItem : null, inset ? "ps-8" : null]}
		>
			{slots.default?.()}
		</component>
	);
}
