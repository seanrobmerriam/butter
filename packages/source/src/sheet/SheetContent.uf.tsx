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
	showCloseButton?: boolean;
}

const sideStyles: Record<SheetSide, string> = {
	top: "inset-x-0 top-0 border-b",
	right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
	bottom: "inset-x-0 bottom-0 border-t",
	left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
};

// Insets define the size, so no h-full; border wraps all edges
const floatingSideStyles: Record<SheetSide, string> = {
	top: "inset-x-2 top-2 rounded-lg border",
	right: "inset-y-2 right-2 w-3/4 rounded-lg border sm:max-w-sm",
	bottom: "inset-x-2 bottom-2 rounded-lg border",
	left: "inset-y-2 left-2 w-3/4 rounded-lg border sm:max-w-sm",
};

// Where the panel waits off screen, and where it starts from as it opens.
const closedStyles: Record<SheetSide, string> = {
	top: "hidden -translate-y-full",
	right: "hidden translate-x-full",
	bottom: "hidden translate-y-full",
	left: "hidden -translate-x-full",
};
const openStyles: Record<SheetSide, string> = {
	top: "translate-y-0 starting:-translate-y-full",
	right: "translate-x-0 starting:translate-x-full",
	bottom: "translate-y-0 starting:translate-y-full",
	left: "translate-x-0 starting:-translate-x-full",
};

export default function SheetContent({ side = "right", floating = false, showCloseButton = true }: SheetContentProps) {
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
			data-side={side}
			data-state={open.value ? "open" : "closed"}
			class={[
				"fixed z-50 gap-4 bg-background p-6 shadow-lg focus:outline-none",
				// `display` is part of the transition, so the panel stays visible until it has slid out.
				"transition-[translate,display] transition-discrete ease-in-out motion-reduce:transition-none",
				floating ? floatingSideStyles[side] : sideStyles[side],
				open.value ? openStyles[side] : closedStyles[side],
			]}
			style={{ transitionDuration: `${duration.value}ms` }}
		>
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("last")} />
			{slots.default?.()}
			{showCloseButton ? (
				<button
					type="button"
					data-sheet-close
					class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
				>
					<HugeIcon icon={Cancel01Icon} class="size-4" />
					<span class="sr-only">Close</span>
				</button>
			) : null}
			<span tabindex="0" aria-hidden="true" data-focus-guard onFocus={() => wrapTo("first")} />
		</div>
	);
}
