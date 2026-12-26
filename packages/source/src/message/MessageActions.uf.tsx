import { defineSlots, type Element } from "@uxfront/unframework";

export interface MessageActionsProps {
	/** The group's accessible name. */
	label?: string;
}

/** Buttons that act on a Message, as MessageAction and CopyButton. */
export default function MessageActions({ label = "Message actions" }: MessageActionsProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="group" aria-label={label} class="flex items-center gap-1 text-muted-foreground" data-slot="message-actions">
			{slots.default?.()}
		</div>
	);
}
