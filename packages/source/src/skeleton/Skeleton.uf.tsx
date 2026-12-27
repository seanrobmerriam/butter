import "./Skeleton.css";

export interface SkeletonProps {
	/**
	 * `rect` has no size of its own, so give it one with classes. `circle` is round and 40 px wide
	 * unless a class sizes it. `text` is one line high and as wide as its container.
	 */
	shape?: "rect" | "circle" | "text";
}

export default function Skeleton({ shape = "rect" }: SkeletonProps) {
	// An inline-block span, so it's valid inside a paragraph or a button. The shape's size, display
	// and rounding live in Skeleton.css, in a low-priority layer, so a class the caller adds wins.
	// The pulse stops for users who prefer reduced motion.
	return <span class="skeleton bg-muted motion-safe:animate-pulse" data-slot="skeleton" data-shape={shape} aria-hidden="true" />;
}
