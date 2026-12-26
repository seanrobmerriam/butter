import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { floatingClasses, type FloatingAlign, type FloatingSide } from "../lib/floating";
import { HoverCardContentIdKey, HoverCardOpenKey } from "./HoverCard.uf.tsx";

export interface HoverCardContentProps {
	align?: FloatingAlign;
	side?: FloatingSide;
	/** Pixels between the trigger and the card. */
	sideOffset?: number;
	/** Renders a `<span>` rather than a `<div>`, for a HoverCard in a paragraph. Its content must be inline elements too. */
	inline?: boolean;
}

export default function HoverCardContent({ align = "center", side = "bottom", sideOffset = 4, inline = false }: HoverCardContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(HoverCardOpenKey, closed);
	const id = inject(HoverCardContentIdKey);
	return (
		<component
			is={inline ? "span" : "div"}
			id={id}
			class={[
				"z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=closed]:hidden",
				floatingClasses(side, align),
			]}
			style={{ margin: `${sideOffset}px` }}
			data-hover-card-content
			data-slot="hover-card-content"
			data-side={side}
			data-align={align}
			data-state={open.value ? "open" : "closed"}
		>
			{slots.default?.()}
		</component>
	);
}
