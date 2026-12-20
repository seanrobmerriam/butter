import { defineSlots, type Element } from "@uxfront/unframework";
import { labelBase } from "../lib/menu-styles";

export interface DropdownMenuLabelProps {
	/** Indents the label to line up with checkbox and radio items. */
	inset?: boolean;
}

export default function DropdownMenuLabel({ inset = false }: DropdownMenuLabelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class={[labelBase, inset ? "ps-8" : null]} data-slot="dropdown-menu-label">
			{slots.default?.()}
		</div>
	);
}
