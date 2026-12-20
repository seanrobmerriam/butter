import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { floatingClasses, type FloatingAlign, type FloatingSide } from "../lib/floating";
import { PopoverIdKey, PopoverOpenKey } from "./Popover.uf.tsx";

export interface PopoverContentProps {
	align?: FloatingAlign;
	side?: FloatingSide;
	/** Pixels between the trigger and the content. */
	sideOffset?: number;
	/** Names the panel. Without it, the panel takes its name from the trigger. */
	label?: string;
}

export default function PopoverContent({ align = "center", side = "bottom", sideOffset = 4, label }: PopoverContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(PopoverOpenKey, closed);
	const id = inject(PopoverIdKey);
	return (
		<div
			id={id ? `${id}-content` : undefined}
			class={[
				"z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=closed]:hidden",
				floatingClasses(side, align),
			]}
			style={{ margin: `${sideOffset}px` }}
			tabindex="-1"
			data-popover-content
			data-slot="popover-content"
			data-side={side}
			data-align={align}
			data-state={open.value ? "open" : "closed"}
			role="dialog"
			aria-modal="false"
			aria-label={label}
			aria-labelledby={label || !id ? undefined : `${id}-trigger`}
		>
			{slots.default?.()}
		</div>
	);
}
