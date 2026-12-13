import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { floatingClasses, type FloatingAlign, type FloatingSide } from "../lib/floating";
import { PopoverContentIdKey, PopoverOpenKey } from "./Popover.uf.tsx";

export interface PopoverContentProps {
	align?: FloatingAlign;
	side?: FloatingSide;
	/** Pixels between the trigger and the content. */
	sideOffset?: number;
}

export default function PopoverContent({ align = "center", side = "bottom", sideOffset = 4 }: PopoverContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(PopoverOpenKey, closed);
	const id = inject(PopoverContentIdKey);
	return (
		<div
			id={id}
			class={[
				"z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none",
				floatingClasses(side, align),
				open.value ? null : "hidden",
			]}
			style={{ margin: `${sideOffset}px` }}
			data-popover-content
			data-side={side}
			data-align={align}
			data-state={open.value ? "open" : "closed"}
			role="dialog"
			aria-modal="false"
		>
			{slots.default?.()}
		</div>
	);
}
