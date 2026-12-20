import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { floatingClasses, type FloatingAlign, type FloatingSide } from "../lib/floating";
import { TooltipContentIdKey, TooltipOpenKey } from "./Tooltip.uf.tsx";

export interface TooltipContentProps {
	side?: FloatingSide;
	align?: FloatingAlign;
	/** Pixels between the trigger and the tooltip. */
	sideOffset?: number;
}

// It stays in the page while hidden, so aria-describedby always finds its text.
export default function TooltipContent({ side = "top", align = "center", sideOffset = 4 }: TooltipContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(TooltipOpenKey, closed);
	const id = inject(TooltipContentIdKey);
	return (
		<div
			id={id}
			class={[
				"z-50 w-max max-w-xs rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md data-[state=closed]:invisible",
				floatingClasses(side, align),
			]}
			style={{ margin: `${sideOffset}px` }}
			data-tooltip-content
			data-slot="tooltip-content"
			data-side={side}
			data-align={align}
			data-state={open.value ? "open" : "closed"}
			role="tooltip"
		>
			{slots.default?.()}
		</div>
	);
}
