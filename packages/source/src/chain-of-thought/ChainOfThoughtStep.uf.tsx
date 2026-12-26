import { defineSlots, type Element } from "@uxfront/unframework";
import type { HugeIconData } from "../icon/icon-nodes";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { statusClasses, statusIcon, statusText, type WorkStatus } from "../lib/status";

export interface ChainOfThoughtStepProps {
	/** What the step did. */
	label: string;
	/** More about the step, below the label. */
	description?: string;
	status?: WorkStatus;
	/** The status in words, for screen readers. */
	statusLabel?: string;
	/** An icon for the kind of step, such as a search, in place of the status icon. */
	icon?: HugeIconData;
}

/** One step of a ChainOfThought. Its content shows below the text: sources, badges or an image. */
export default function ChainOfThoughtStep({ label, description, status = "complete", statusLabel, icon }: ChainOfThoughtStepProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="listitem" class="flex gap-3 text-sm" data-slot="chain-of-thought-step" data-status={status}>
			<div class="flex flex-col items-center gap-1 pt-0.5">
				<HugeIcon icon={icon ?? statusIcon(status)} class={icon ? "size-4 shrink-0 text-muted-foreground" : statusClasses(status)} />
				<span class="w-px flex-1 bg-border" data-slot="chain-of-thought-line" aria-hidden="true" />
			</div>
			<div class="flex min-w-0 flex-1 flex-col gap-1 pb-4">
				<div class={status === "pending" || status === "cancelled" ? "text-muted-foreground" : "text-foreground"}>
					{label}
					<span class="sr-only">{` (${statusText(status, statusLabel)})`}</span>
				</div>
				{description ? <p class="text-xs text-muted-foreground">{description}</p> : null}
				<div class="pt-1 empty:hidden">{slots.default?.()}</div>
			</div>
		</div>
	);
}
