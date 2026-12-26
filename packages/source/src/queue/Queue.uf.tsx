import { defineSlots, type Element } from "@uxfront/unframework";
import { panelClasses } from "../lib/agent-styles";

export interface QueueProps {
	/** The queue's accessible name. */
	label?: string;
}

/** What's lined up for an agent, such as messages waiting their turn, in QueueSections. */
export default function Queue({ label = "Queue" }: QueueProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="group" aria-label={label} class={["flex flex-col gap-1 p-2", panelClasses]} data-slot="queue">
			{slots.default?.()}
		</div>
	);
}
