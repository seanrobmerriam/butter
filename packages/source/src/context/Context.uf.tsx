import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";
import HoverCard from "../hover-card/HoverCard.uf.tsx";
import HoverCardContent from "../hover-card/HoverCardContent.uf.tsx";
import HoverCardTrigger from "../hover-card/HoverCardTrigger.uf.tsx";
import type { FloatingAlign, FloatingSide } from "../lib/floating";
import Progress from "../progress/Progress.uf.tsx";
import { formatCost, formatTokens, usageVariant, usedPercent, type ContextUsage } from "./usage";

export interface ContextProps {
	/** Tokens used so far. */
	used: number;
	/** Tokens the model's context window holds. */
	max: number;
	/** What used them, a row each. */
	usage?: ContextUsage[];
	/** What the conversation has cost so far, in `currency`. */
	cost?: number;
	/** The currency of the costs, as an ISO 4217 code. */
	currency?: string;
	/** What it measures, for the card's heading and screen readers. */
	label?: string;
	costLabel?: string;
	/** The side of the button the card opens on. */
	side?: FloatingSide;
	align?: FloatingAlign;
}

/**
 * How full the model's context window is: a small ring and a percentage, with a card on hover or
 * focus that breaks it down. The ring and bar turn to the warning colour at 80% and the
 * destructive one at 95%. Its content shows at the end of the card.
 */
export default function Context({
	used,
	max,
	usage = [],
	cost,
	currency = "USD",
	label = "Context window",
	costLabel = "Total cost",
	side = "top",
	align = "end",
}: ContextProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="inline-block" data-slot="context">
			<HoverCard>
				<HoverCardTrigger>
					<button
						type="button"
						class={buttonClasses("ghost", "sm")}
						aria-label={`${label}: ${usedPercent(used, max)}%, ${formatTokens(used)} / ${formatTokens(max)}`}
					>
						<span class="tabular-nums">{`${usedPercent(used, max)}%`}</span>
						<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" class="-rotate-90">
							<circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="3" opacity="0.2" />
							<circle
								cx="10"
								cy="10"
								r="8"
								stroke="currentColor"
								stroke-width="3"
								pathLength="100"
								stroke-dasharray={`${usedPercent(used, max)} 100`}
								class={
									{ default: "text-foreground", warning: "text-warning-foreground", destructive: "text-destructive-foreground" }[
										usageVariant(usedPercent(used, max))
									]
								}
							/>
						</svg>
					</button>
				</HoverCardTrigger>
				<HoverCardContent side={side} align={align}>
					<div class="flex flex-col gap-3 text-sm">
						<div class="flex items-baseline justify-between gap-2">
							<span class="font-medium">{label}</span>
							<span class="text-xs tabular-nums text-muted-foreground">{`${formatTokens(used)} / ${formatTokens(max)}`}</span>
						</div>
						<Progress value={usedPercent(used, max)} variant={usageVariant(usedPercent(used, max))} aria-label={label} />
						{usage.length > 0 ? (
							<ul class="flex flex-col gap-1.5 text-xs">
								{usage.map((row, index) => (
									<li key={index} class="flex items-baseline gap-3">
										<span class="flex-1 text-muted-foreground">{row.label}</span>
										<span class="tabular-nums">{formatTokens(row.tokens)}</span>
										{row.cost !== undefined ? (
											<span class="min-w-12 text-end tabular-nums text-muted-foreground">{formatCost(row.cost, currency)}</span>
										) : null}
									</li>
								))}
							</ul>
						) : null}
						{cost !== undefined ? (
							<div class="flex items-baseline justify-between gap-3 border-t pt-2 text-xs">
								<span class="text-muted-foreground">{costLabel}</span>
								<span class="font-medium tabular-nums">{formatCost(cost, currency)}</span>
							</div>
						) : null}
						<div class="empty:hidden">{slots.default?.()}</div>
					</div>
				</HoverCardContent>
			</HoverCard>
		</div>
	);
}
