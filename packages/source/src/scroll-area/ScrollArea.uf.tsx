import { defineSlots, type Element } from "@uxfront/unframework";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export interface ScrollAreaProps {
	orientation?: ScrollAreaOrientation;
	/** Names the area for screen readers and makes it a landmark region. */
	label?: string;
}

const overflowStyles: Record<ScrollAreaOrientation, string> = {
	vertical: "overflow-y-auto overflow-x-hidden",
	horizontal: "overflow-x-auto overflow-y-hidden",
	both: "overflow-auto",
};

const scrollbarStyles = [
	// Standard properties (Firefox, Chromium 121+)
	"[scrollbar-width:thin] [scrollbar-color:var(--color-input)_transparent]",
	// WebKit fallback (Safari)
	"[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2",
	"[&::-webkit-scrollbar-track]:bg-transparent",
	"[&::-webkit-scrollbar-thumb]:bg-input [&::-webkit-scrollbar-thumb]:rounded-full",
].join(" ");

/**
 * A scrollable region with thin scrollbars. It takes keyboard focus, so keyboard users can scroll
 * it with the arrow keys in every browser (Safari doesn't make scrollable regions focusable itself).
 */
export default function ScrollArea({ orientation = "vertical", label }: ScrollAreaProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class={[
				"relative outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
				overflowStyles[orientation],
				scrollbarStyles,
			]}
			data-slot="scroll-area"
			data-orientation={orientation}
			tabindex="0"
			role={label ? "region" : undefined}
			aria-label={label}
		>
			{slots.default?.()}
		</div>
	);
}
