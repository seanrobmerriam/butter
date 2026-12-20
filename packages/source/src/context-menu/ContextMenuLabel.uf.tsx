import { defineSlots, type Element } from "@uxfront/unframework";
import { labelBase } from "../lib/menu-styles";

export interface ContextMenuLabelProps {
	/** Indents the label to line up with checkbox and radio items. */
	inset?: boolean;
}

export default function ContextMenuLabel({ inset = false }: ContextMenuLabelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class={[labelBase, inset ? "ps-8" : null]} data-slot="context-menu-label">
			{slots.default?.()}
		</div>
	);
}
