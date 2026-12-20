import { defineSlots, type Element } from "@uxfront/unframework";
import { shortcutBase } from "../lib/menu-styles";

// Shows an item's keyboard shortcut at its end. It only shows it: handle the keys yourself.
export default function DropdownMenuShortcut() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class={shortcutBase} data-slot="dropdown-menu-shortcut">
			{slots.default?.()}
		</span>
	);
}
