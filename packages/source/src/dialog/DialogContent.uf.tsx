import { computed, defineSlots, inject, useTemplateRef, type Element } from "@uxfront/unframework";
import { focusEdge } from "../lib/dom";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Cancel01Icon } from "../icon/icons";
import { DialogIdsKey, DialogOpenKey } from "./Dialog.uf.tsx";

export interface DialogContentProps {
	/** Shows the X button in the top corner. */
	showClose?: boolean;
	/** The X button's accessible name. */
	closeLabel?: string;
}

const contentClasses =
	"fixed left-1/2 top-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-lg border bg-background p-6 shadow-lg focus:outline-none data-[state=closed]:hidden";

export default function DialogContent({ showClose = true, closeLabel = "Close" }: DialogContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DialogOpenKey, closed);
	const ids = inject(DialogIdsKey);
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
			aria-labelledby={ids?.title}
			aria-describedby={ids?.description}
			tabindex="-1"
			data-dialog-content
			data-slot="dialog-content"
			data-state={open.value ? "open" : "closed"}
			class={contentClasses}
		>
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("last")} />
			{slots.default?.()}
			{showClose ? (
				<button
					type="button"
					data-dialog-close
					data-slot="dialog-close-button"
					aria-label={closeLabel}
					class="absolute end-4 top-4 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
				>
					<HugeIcon icon={Cancel01Icon} size={16} />
				</button>
			) : null}
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("first")} />
		</div>
	);
}
