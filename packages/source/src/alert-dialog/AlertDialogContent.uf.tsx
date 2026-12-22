import { computed, defineSlots, inject, useTemplateRef, type Element } from "@uxfront/unframework";
import { focusEdge } from "../lib/dom";
import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog.uf.tsx";

const contentClasses =
	"fixed left-1/2 top-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border bg-background shadow-lg focus:outline-none data-[state=closed]:hidden";

export default function AlertDialogContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(AlertDialogOpenKey, closed);
	const ids = inject(AlertDialogIdsKey);
	const content = useTemplateRef<HTMLDivElement>();

	// Focus guards keep Tab inside: reaching one past an end moves focus to the other end.
	function wrapTo(edge: "first" | "last") {
		focusEdge(content.value, edge);
	}

	return (
		<div
			ref={content}
			id={ids?.content}
			role="alertdialog"
			aria-modal="true"
			aria-labelledby={ids?.title}
			aria-describedby={ids?.description}
			tabindex="-1"
			data-alert-dialog-content
			data-slot="alert-dialog-content"
			data-state={open.value ? "open" : "closed"}
			class={contentClasses}
		>
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("last")} />
			{slots.default?.()}
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("first")} />
		</div>
	);
}
