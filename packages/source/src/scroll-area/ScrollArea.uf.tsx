import { defineSlots, type Element } from "@uxfront/unframework";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export interface ScrollAreaProps {
	orientation?: ScrollAreaOrientation;
}

const overflowStyles: Record<ScrollAreaOrientation, string> = {
	vertical: "overflow-y-auto overflow-x-hidden",
	horizontal: "overflow-x-auto overflow-y-hidden",
	both: "overflow-auto",
};

const scrollbarStyles = [
	// Standard properties (Firefox, Chromium 121+)
	"[scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]",
	// WebKit fallback (Safari)
	"[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2",
	"[&::-webkit-scrollbar-track]:bg-transparent",
	"[&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full",
].join(" ");

export default function ScrollArea({ orientation = "vertical" }: ScrollAreaProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class={["relative", overflowStyles[orientation], scrollbarStyles]}>{slots.default?.()}</div>;
}
