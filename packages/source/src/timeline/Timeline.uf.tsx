import { defineSlots, type Element } from "@uxfront/unframework";

export type TimelineSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface TimelineItemData {
	title: string;
	/** The time as shown. */
	time?: string;
	/** The time as an ISO string, for the <time> element. */
	datetime?: string;
	description?: string;
	/** Marks the current step: fills its dot with the primary colour and sets `aria-current="step"`. */
	active?: boolean;
}

export interface TimelineProps {
	items: TimelineItemData[];
	/** Dot size, spacing and text size. */
	size?: TimelineSize;
	/** Makes each item's title a heading of this level for screen readers. Without it, titles are plain text. */
	level?: 1 | 2 | 3 | 4 | 5 | 6;
}

// The text sizes reach into the item's parts, so TimelineTitle and friends in the `item` slot follow them.
const listSizes: Record<TimelineSize, string> = {
	xs: "[&_[data-slot=timeline-title]]:text-xs [&_[data-slot=timeline-description]]:text-xs [&_[data-slot=timeline-time]]:text-[10px]",
	sm: "[&_[data-slot=timeline-title]]:text-sm [&_[data-slot=timeline-description]]:text-xs [&_[data-slot=timeline-time]]:text-xs",
	default: "[&_[data-slot=timeline-title]]:text-sm [&_[data-slot=timeline-description]]:text-sm [&_[data-slot=timeline-time]]:text-xs",
	lg: "[&_[data-slot=timeline-title]]:text-base [&_[data-slot=timeline-description]]:text-sm [&_[data-slot=timeline-time]]:text-sm",
	xl: "[&_[data-slot=timeline-title]]:text-lg [&_[data-slot=timeline-description]]:text-base [&_[data-slot=timeline-time]]:text-sm",
};

// The connecting line runs through the dot's centre: half the dot's width, less half the line's.
const itemSizes: Record<TimelineSize, string> = {
	xs: "gap-3 pb-4 before:left-[4px]",
	sm: "gap-3 pb-6 before:left-[4.5px]",
	default: "gap-4 pb-8 before:left-[5px]",
	lg: "gap-4 pb-10 before:left-[6px]",
	xl: "gap-5 pb-12 before:left-[7px]",
};

const dotSizes: Record<TimelineSize, string> = {
	xs: "mt-1 size-[9px]",
	sm: "mt-1.5 size-[10px]",
	default: "mt-1.5 size-[11px]",
	lg: "mt-2 size-[13px]",
	xl: "mt-2.5 size-[15px]",
};

/**
 * A vertical timeline. Its items are data rather than child components, since a list item must
 * be the list's own child. Customize an item's text with the `item` slot (TimelineTitle,
 * TimelineTime and TimelineDescription fit there).
 */
export default function Timeline({ items, size = "default", level }: TimelineProps) {
	const slots = defineSlots<{ item?(props: { item: TimelineItemData; index: number }): Element }>();
	return (
		<ol class={["flex flex-col", listSizes[size]]} data-slot="timeline" data-size={size}>
			{items.map((item, index) => (
				<li
					key={index}
					// The ::before line connects the dots; the last item hides it.
					class={[
						"relative flex last:pb-0 before:absolute before:top-3 before:h-full before:w-px before:bg-border last:before:hidden",
						itemSizes[size],
					]}
					data-slot="timeline-item"
					data-active={item.active ? "" : undefined}
					aria-current={item.active ? "step" : undefined}
				>
					<span
						class={[
							"relative shrink-0 rounded-full border-2",
							dotSizes[size],
							item.active ? "border-primary bg-primary" : "border-border bg-background",
						]}
						data-slot="timeline-dot"
						aria-hidden="true"
					/>
					<div class="flex min-w-0 flex-col gap-1">
						{slots.item?.({ item, index }) ?? (
							<>
								{item.time ? (
									<time class="text-xs text-muted-foreground" datetime={item.datetime} data-slot="timeline-time">
										{item.time}
									</time>
								) : null}
								<div
									class="text-sm font-medium leading-snug"
									data-slot="timeline-title"
									role={level ? "heading" : undefined}
									aria-level={level}
								>
									{item.title}
								</div>
								{item.description ? (
									<p class="text-sm text-muted-foreground" data-slot="timeline-description">
										{item.description}
									</p>
								) : null}
							</>
						)}
					</div>
				</li>
			))}
		</ol>
	);
}
