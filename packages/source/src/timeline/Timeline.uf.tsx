import { defineSlots, type Element } from "@uxfront/unframework";

export interface TimelineItemData {
	title: string;
	/** The time as shown. */
	time?: string;
	/** The time as an ISO string, for the <time> element. */
	datetime?: string;
	description?: string;
	/** Marks the current step — fills the dot with the primary color */
	active?: boolean;
}

export interface TimelineProps {
	items: TimelineItemData[];
}

/**
 * A vertical timeline. Its items are data rather than child components, since a list item must
 * be the list's own child. Customize an item's text with the `item` slot (TimelineTitle,
 * TimelineTime and TimelineDescription fit there).
 */
export default function Timeline({ items }: TimelineProps) {
	const slots = defineSlots<{ item?(props: { item: TimelineItemData; index: number }): Element }>();
	return (
		<ol class="flex flex-col" data-timeline>
			{items.map((item, index) => (
				<li
					key={index}
					// The ::before line connects dots; the last item hides it
					class="relative flex gap-4 pb-8 last:pb-0 before:absolute before:left-[5px] before:top-4 before:h-full before:w-px before:bg-border last:before:hidden"
					data-timeline-item
					data-active={item.active ? "" : undefined}
				>
					<span
						class={[
							"relative mt-1.5 size-[11px] shrink-0 rounded-full border-2",
							item.active ? "border-primary bg-primary" : "border-border bg-background",
						]}
						aria-hidden="true"
					/>
					<div class="flex min-w-0 flex-col gap-1">
						{slots.item?.({ item, index }) ?? (
							<>
								{item.time ? (
									<time class="text-xs text-muted-foreground" datetime={item.datetime} data-timeline-time>
										{item.time}
									</time>
								) : null}
								<h3 class="text-sm font-medium leading-snug" data-timeline-title>
									{item.title}
								</h3>
								{item.description ? (
									<p class="text-sm text-muted-foreground" data-timeline-description>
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
