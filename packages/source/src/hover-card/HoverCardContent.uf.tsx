import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { floatingClasses, type FloatingAlign } from "../lib/floating";
import { HoverCardContentIdKey, HoverCardOpenKey } from "./HoverCard.uf.tsx";

export interface HoverCardContentProps {
	align?: FloatingAlign;
	side?: "top" | "bottom";
	/** Pixels between the trigger and the card. */
	sideOffset?: number;
}

export default function HoverCardContent({ align = "center", side = "bottom", sideOffset = 4 }: HoverCardContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(HoverCardOpenKey, closed);
	const id = inject(HoverCardContentIdKey);
	return (
		<div
			id={id}
			class={[
				"z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none",
				floatingClasses(side, align),
				open.value ? null : "hidden",
			]}
			style={{ margin: `${sideOffset}px 0` }}
			data-hover-card-content
			data-side={side}
			data-align={align}
			data-state={open.value ? "open" : "closed"}
		>
			{slots.default?.()}
		</div>
	);
}
