import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { TooltipContentIdKey } from "./Tooltip.uf.tsx";

export default function TooltipTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const contentId = inject(TooltipContentIdKey);
	return (
		<span class="cursor-default" data-tooltip-trigger tabindex="0" aria-describedby={contentId}>
			{slots.default?.()}
		</span>
	);
}
