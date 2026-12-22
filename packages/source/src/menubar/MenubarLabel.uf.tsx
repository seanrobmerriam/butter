import { defineSlots, type Element } from "@uxfront/unframework";
import { labelBase } from "../lib/menu-styles";

export interface MenubarLabelProps {
	/** Indents the label to line up with checkbox and radio items. */
	inset?: boolean;
}

export default function MenubarLabel({ inset = false }: MenubarLabelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class={[labelBase, inset ? "ps-8" : null]} data-slot="menubar-label">
			{slots.default?.()}
		</div>
	);
}
