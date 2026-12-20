import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { TooltipContentIdKey } from "./Tooltip.uf.tsx";

export interface TooltipTriggerProps {
	/**
	 * Makes the trigger itself take focus, for plain text. Leave it off when it wraps a button or
	 * link, which take focus on their own and get the description when focused.
	 */
	focusable?: boolean;
}

export default function TooltipTrigger({ focusable = false }: TooltipTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const contentId = inject(TooltipContentIdKey);
	return (
		<span
			class={[
				"inline-flex cursor-default rounded-sm outline-none",
				focusable ? "underline decoration-dotted underline-offset-4 focus-visible:ring-[3px] focus-visible:ring-ring/50" : null,
			]}
			data-tooltip-trigger
			data-slot="tooltip-trigger"
			tabindex={focusable ? 0 : undefined}
			aria-describedby={focusable ? contentId : undefined}
		>
			{slots.default?.()}
		</span>
	);
}
