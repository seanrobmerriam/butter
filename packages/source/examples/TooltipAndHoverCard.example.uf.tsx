import HoverCard from "../src/hover-card/HoverCard.uf.tsx";
import HoverCardContent from "../src/hover-card/HoverCardContent.uf.tsx";
import HoverCardTrigger from "../src/hover-card/HoverCardTrigger.uf.tsx";
import Tooltip from "../src/tooltip/Tooltip.uf.tsx";
import TooltipContent from "../src/tooltip/TooltipContent.uf.tsx";
import TooltipTrigger from "../src/tooltip/TooltipTrigger.uf.tsx";

/**
 * Hover or focus the triggers.
 * @category Tooltip
 */
export default function TooltipAndHoverCard() {
	return (
		<div class="flex h-48 items-center gap-12">
			<Tooltip>
				<TooltipTrigger focusable>Hover me</TooltipTrigger>
				<TooltipContent>Add to library</TooltipContent>
			</Tooltip>
			<HoverCard>
				<HoverCardTrigger>
					<span class="underline">@astroaccess</span>
				</HoverCardTrigger>
				<HoverCardContent>Accessible components for every framework.</HoverCardContent>
			</HoverCard>
		</div>
	);
}
