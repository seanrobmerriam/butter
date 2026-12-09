/**
 * Places floating content (popover, hover card, tooltip, menu) next to its trigger with CSS alone:
 * the component's root is `relative inline-block`, and the content is absolutely positioned on
 * one side of it. It doesn't flip at the viewport's edges.
 */
export type FloatingSide = "top" | "right" | "bottom" | "left";
export type FloatingAlign = "start" | "center" | "end";

const sideClasses: Record<FloatingSide, string> = {
	top: "bottom-full",
	bottom: "top-full",
	left: "right-full",
	right: "left-full",
};

const horizontalAlign: Record<FloatingAlign, string> = {
	start: "left-0",
	center: "left-1/2 -translate-x-1/2",
	end: "right-0",
};

const verticalAlign: Record<FloatingAlign, string> = {
	start: "top-0",
	center: "top-1/2 -translate-y-1/2",
	end: "bottom-0",
};

/** The classes that put content on `side` of its trigger, aligned to its `align` edge. */
export function floatingClasses(side: FloatingSide, align: FloatingAlign): string {
	const along = side === "top" || side === "bottom" ? horizontalAlign[align] : verticalAlign[align];
	return `absolute ${sideClasses[side]} ${along}`;
}

