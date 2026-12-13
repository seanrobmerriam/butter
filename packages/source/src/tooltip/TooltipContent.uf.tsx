import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { floatingClasses, type FloatingSide } from "../lib/floating";
import { TooltipContentIdKey, TooltipOpenKey } from "./Tooltip.uf.tsx";

export interface TooltipContentProps {
	side?: FloatingSide;
}

// It stays in the page while hidden, so the trigger's aria-describedby always finds its text.
export default function TooltipContent({ side = "top" }: TooltipContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(TooltipOpenKey, closed);
	const id = inject(TooltipContentIdKey);
	return (
		<div
			id={id}
			class={[
				"z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md whitespace-nowrap m-1",
				floatingClasses(side, "center"),
				open.value ? null : "invisible",
			]}
			data-tooltip-content
			data-side={side}
			data-state={open.value ? "open" : "closed"}
			role="tooltip"
		>
			{slots.default?.()}
		</div>
	);
}
