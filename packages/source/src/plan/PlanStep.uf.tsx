import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { statusClasses, statusIcon, statusText, type WorkStatus } from "../lib/status";

export interface PlanStepProps {
	status?: WorkStatus;
	/** The status in words, for screen readers. */
	statusLabel?: string;
}

/** One step of a Plan. */
export default function PlanStep({ status = "pending", statusLabel }: PlanStepProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="listitem" class="flex items-start gap-2.5" data-slot="plan-step" data-status={status}>
			<HugeIcon icon={statusIcon(status)} class={["mt-0.5", statusClasses(status)]} />
			<div class={["min-w-0 flex-1", status === "cancelled" ? "text-muted-foreground line-through" : null]}>{slots.default?.()}</div>
			<span class="sr-only">{statusText(status, statusLabel)}</span>
		</div>
	);
}
