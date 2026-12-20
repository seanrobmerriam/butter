import { computed, defineSlots, inject, useTemplateRef, type Element } from "@uxfront/unframework";
import { focusEdge } from "../lib/dom";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Cancel01Icon } from "../icon/icons";
import { SheetDurationKey, SheetIdsKey, SheetOpenKey } from "./Sheet.uf.tsx";

export type SheetSide = "top" | "right" | "bottom" | "left";

export interface SheetContentProps {
	side?: SheetSide;
	/** Detach the panel from the screen edges with margins and rounded corners */
	floating?: boolean;
	/** Shows the X button in the top corner. */
	showClose?: boolean;
	/** The X button's accessible name. */
	closeLabel?: string;
}

const sideStyles: Record<SheetSide, string> = {
	top: "inset-x-0 top-0 max-h-[85dvh] border-b",
	right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
	bottom: "inset-x-0 bottom-0 max-h-[85dvh] border-t",
	left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
};

// Insets define the size, so no h-full; border wraps all edges
const floatingSideStyles: Record<SheetSide, string> = {
	top: "inset-x-2 top-2 max-h-[85dvh] rounded-lg border",
	right: "inset-y-2 right-2 w-3/4 rounded-lg border sm:max-w-sm",
	bottom: "inset-x-2 bottom-2 max-h-[85dvh] rounded-lg border",
	left: "inset-y-2 left-2 w-3/4 rounded-lg border sm:max-w-sm",
};

// Where the panel waits off screen while closed, and where it starts from as it opens. Driven by
// data-state, so the Astro script only has to flip the attribute.
const slideStyles: Record<SheetSide, string> = {
	top: "data-[state=closed]:-translate-y-full data-[state=open]:starting:-translate-y-full",
	right: "data-[state=closed]:translate-x-full data-[state=open]:starting:translate-x-full",
	bottom: "data-[state=closed]:translate-y-full data-[state=open]:starting:translate-y-full",
	left: "data-[state=closed]:-translate-x-full data-[state=open]:starting:-translate-x-full",
};

export default function SheetContent({ side = "right", floating = false, showClose = true, closeLabel = "Close" }: SheetContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(SheetOpenKey, closed);
	const standard = computed(() => 500);
	const duration = inject(SheetDurationKey, standard);
	const ids = inject(SheetIdsKey);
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
			// While it slides out it is still displayed, so keep focus and clicks out of it.
			inert={!open.value}
			data-sheet-content
			data-slot="sheet-content"
			data-side={side}
			data-state={open.value ? "open" : "closed"}
			class={[
				"fixed z-50 flex flex-col gap-4 overflow-y-auto bg-background p-6 shadow-lg focus:outline-none data-[state=closed]:hidden",
				// `display` is part of the transition, so the panel stays visible until it has slid out.
				"transition-[translate,display] transition-discrete ease-in-out motion-reduce:transition-none",
				floating ? floatingSideStyles[side] : sideStyles[side],
				slideStyles[side],
			]}
			style={{ transitionDuration: `${duration.value}ms` }}
		>
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("last")} />
			{slots.default?.()}
			{showClose ? (
				<button
					type="button"
					data-sheet-close
					data-slot="sheet-close-button"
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
