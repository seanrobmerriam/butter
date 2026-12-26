import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { statusClasses, statusIcon, statusText, type WorkStatus } from "../lib/status";

export interface QueueItemProps {
	status?: WorkStatus;
	/** The status in words, for screen readers. */
	statusLabel?: string;
	/** More about the item, below its content. */
	description?: string;
}

/** One item in a QueueSection. Put buttons that act on it, such as Remove, in the `actions` slot. */
export default function QueueItem({ status = "pending", statusLabel, description }: QueueItemProps) {
	const slots = defineSlots<{ default?(): Element; actions?(): Element }>();
	return (
		<div role="listitem" class="flex items-start gap-2.5 rounded-md px-2 py-1.5 text-sm" data-slot="queue-item" data-status={status}>
			<HugeIcon icon={statusIcon(status)} class={["mt-0.5", statusClasses(status)]} />
			<div class="flex min-w-0 flex-1 flex-col">
				<div class={status === "complete" || status === "cancelled" ? "text-muted-foreground line-through" : "text-foreground"}>
					{slots.default?.()}
				</div>
				{description ? <div class="text-xs text-muted-foreground">{description}</div> : null}
			</div>
			<span class="sr-only">{statusText(status, statusLabel)}</span>
			<div class="flex shrink-0 items-center gap-1 empty:hidden" data-slot="queue-item-actions">
				{slots.actions?.()}
			</div>
		</div>
	);
}
