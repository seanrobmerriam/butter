import type { HugeIconData } from "../icon/icon-nodes";
import { CancelCircleIcon, CheckmarkCircle01Icon, CircleIcon, Clock01Icon, Loading03Icon, MinusSignIcon } from "../icon/icons";

/** Where a piece of an agent's work stands. Shared by Task, Tool, Subagent, Plan and ChainOfThought. */
export type WorkStatus = "pending" | "running" | "waiting" | "complete" | "error" | "cancelled";

const icons: Record<WorkStatus, HugeIconData> = {
	pending: CircleIcon,
	running: Loading03Icon,
	waiting: Clock01Icon,
	complete: CheckmarkCircle01Icon,
	error: CancelCircleIcon,
	cancelled: MinusSignIcon,
};

const classes: Record<WorkStatus, string> = {
	pending: "text-muted-foreground",
	running: "animate-spin text-foreground motion-reduce:animate-none",
	waiting: "text-warning-foreground",
	complete: "text-success-foreground",
	error: "text-destructive-foreground",
	cancelled: "text-muted-foreground",
};

const labels: Record<WorkStatus, string> = {
	pending: "Pending",
	running: "Running",
	waiting: "Waiting for you",
	complete: "Done",
	error: "Failed",
	cancelled: "Cancelled",
};

export function statusIcon(status: WorkStatus): HugeIconData {
	return icons[status];
}

/** The status icon's colour, and its spin while running. */
export function statusClasses(status: WorkStatus): string {
	return `size-4 shrink-0 ${classes[status]}`;
}

/** The status in words, for screen readers and badges; `label` replaces the English default. */
export function statusText(status: WorkStatus, label?: string): string {
	return label ?? labels[status];
}
