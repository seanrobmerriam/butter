import { defineSlots, type Element } from "@uxfront/unframework";

export interface TimelineTimeProps {
	datetime?: string;
}

export default function TimelineTime({ datetime }: TimelineTimeProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<time class="text-xs text-muted-foreground" datetime={datetime} data-slot="timeline-time">
			{slots.default?.()}
		</time>
	);
}
