import { defineModel, defineSlots, nextTick, useId, useTemplateRef, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";
import { panelClasses } from "../lib/agent-styles";

export type ConfirmationDecision = "pending" | "approved" | "rejected";

export interface ConfirmationProps {
	/** What the agent asks to do. */
	title: string;
	/** Why, or what it affects. */
	description?: string;
	approveLabel?: string;
	rejectLabel?: string;
	/** Replaces the buttons once approved. */
	approvedMessage?: string;
	/** Replaces the buttons once rejected. */
	rejectedMessage?: string;
	/** Makes the approve button a destructive one, for an action that can't be undone. */
	destructive?: boolean;
	disabled?: boolean;
}

/**
 * Asks before an agent does something. The buttons set the decision (`v-model:decision`:
 * `pending`, `approved` or `rejected`), and a line that says so replaces them. Its content shows
 * what's to be approved, such as a command.
 */
export default function Confirmation({
	title,
	description,
	approveLabel = "Approve",
	rejectLabel = "Reject",
	approvedMessage = "Approved",
	rejectedMessage = "Rejected",
	destructive = false,
	disabled = false,
}: ConfirmationProps) {
	const slots = defineSlots<{ default?(): Element }>();
	/** `pending`, `approved` or `rejected`. */
	const decision = defineModel<ConfirmationDecision>("decision", { default: "pending" });
	const result = useTemplateRef<HTMLParagraphElement>();
	const id = useId();

	// The buttons go away, so focus moves to the line that replaces them.
	async function decide(next: ConfirmationDecision) {
		decision.value = next;
		await nextTick();
		result.value?.focus();
	}

	return (
		<div
			role="group"
			aria-labelledby={`${id}-title`}
			class={["flex flex-col gap-3 p-4 text-sm", panelClasses]}
			data-slot="confirmation"
			data-decision={decision.value}
			data-destructive={destructive ? "" : undefined}
			data-disabled={disabled ? "" : undefined}
			data-approved-message={approvedMessage}
			data-rejected-message={rejectedMessage}
		>
			<div class="flex flex-col gap-1">
				<div id={`${id}-title`} class="font-medium" data-slot="confirmation-title">{title}</div>
				{description ? <p class="text-muted-foreground">{description}</p> : null}
			</div>
			<div class="empty:hidden">{slots.default?.()}</div>
			<div class="flex flex-wrap justify-end gap-2 in-[[data-slot=confirmation]:not([data-decision=pending])]:hidden" data-slot="confirmation-actions">
				<button
					type="button"
					class={buttonClasses("outline", "sm")}
					disabled={disabled}
					data-decide="rejected"
					onClick={() => decide("rejected")}
				>
					{rejectLabel}
				</button>
				<button
					type="button"
					class={buttonClasses(destructive ? "destructive-solid" : "default", "sm")}
					disabled={disabled}
					data-decide="approved"
					onClick={() => decide("approved")}
				>
					{approveLabel}
				</button>
			</div>
			<p
				ref={result}
				tabindex="-1"
				class="font-medium outline-none empty:hidden in-[[data-slot=confirmation][data-decision=approved]]:text-success-foreground in-[[data-slot=confirmation][data-decision=rejected]]:text-destructive-foreground"
				data-slot="confirmation-result"
			>
				{decision.value === "approved" ? approvedMessage : decision.value === "rejected" ? rejectedMessage : ""}
			</p>
		</div>
	);
}
