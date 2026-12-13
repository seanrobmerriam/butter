import { defineSlots, type Element } from "@uxfront/unframework";

export interface DropdownMenuLabelProps {
	/** Indents the label to line up with checkbox and radio items. */
	inset?: boolean;
}

export default function DropdownMenuLabel({ inset = false }: DropdownMenuLabelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class={["px-2 py-1.5 text-sm font-semibold", inset ? "pl-8" : null]}>{slots.default?.()}</div>;
}
