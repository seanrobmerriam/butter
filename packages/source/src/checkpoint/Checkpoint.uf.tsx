import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Bookmark01Icon } from "../icon/icons";

export interface CheckpointProps {
	/** What was saved, such as "Before the refactor". */
	label?: string;
}

/** Marks a point in a conversation to go back to. Put a CheckpointTrigger inside. */
export default function Checkpoint({ label = "Checkpoint" }: CheckpointProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="group" aria-label={label} class="flex w-full items-center gap-2 text-xs text-muted-foreground" data-slot="checkpoint">
			<HugeIcon icon={Bookmark01Icon} class="size-4 shrink-0" />
			<span class="truncate">{label}</span>
			<span class="h-px min-w-4 flex-1 bg-border" aria-hidden="true" />
			{slots.default?.()}
		</div>
	);
}
