import { computed, defineSlots, inject, useTemplateRef, type Element } from "@uxfront/unframework";
import { focusEdge } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog.uf.tsx";

export interface CommandDialogContentProps {
	/** The dialog's accessible name. */
	label?: string;
}

// Pinned near the top rather than centred, so the palette doesn't jump as the results filter.
export default function CommandDialogContent({ label = "Command palette" }: CommandDialogContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(CommandDialogOpenKey, closed);
	const ids = inject(CommandDialogIdsKey);
	const content = useTemplateRef<HTMLDivElement>();

	// Focus guards keep Tab inside: reaching one past an end moves focus to the other end.
	function wrapTo(edge: "first" | "last") {
		focusEdge(content.value, edge);
	}

	return (
		<div
			ref={content}
			id={ids?.content}
			role="dialog"
			aria-modal="true"
			aria-label={label}
			tabindex="-1"
			data-command-dialog-content
			data-slot="command-dialog-content"
			data-state={open.value ? "open" : "closed"}
			class="fixed top-[15dvh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-lg border bg-popover shadow-lg focus:outline-none data-[state=closed]:hidden"
		>
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("last")} />
			{slots.default?.()}
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("first")} />
		</div>
	);
}
