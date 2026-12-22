export interface CarouselLayout {
	slidesPerView: number | "auto";
	spacing: number;
}

export interface CarouselBreakpoint {
	slidesPerView?: number | "auto";
	spacing?: number;
}

export interface CarouselBreakpointEntry {
	/** A media query, e.g. "(min-width: 768px)". */
	query: string;
	options: CarouselBreakpoint;
}

/** The layout the base options and the matching breakpoints (later ones win) give. */
export function currentLayout(base: CarouselLayout, breakpoints: CarouselBreakpointEntry[]): CarouselLayout {
	let layout = base;
	for (const entry of breakpoints) {
		if (typeof window !== "undefined" && window.matchMedia(entry.query).matches) {
			layout = {
				slidesPerView: entry.options.slidesPerView ?? layout.slidesPerView,
				spacing: entry.options.spacing ?? layout.spacing,
			};
		}
	}
	return layout;
}

/** The slides of a carousel's content. */
export function slides(content: Element | null): HTMLElement[] {
	if (!content) return [];
	return Array.from(content.querySelectorAll<HTMLElement>(":scope > [data-carousel-item]"));
}

/** How far a slide's start edge sits past the content's (the right edge, right to left), in px. */
function startOffset(content: HTMLElement, item: HTMLElement, vertical: boolean): number {
	const box = content.getBoundingClientRect();
	const rect = item.getBoundingClientRect();
	if (vertical) return rect.top - box.top;
	return getComputedStyle(content).direction === "rtl" ? box.right - rect.right : rect.left - box.left;
}

/** The slide whose start is nearest the start of the content's scroll. Works right to left too. */
export function visibleIndex(content: Element | null, vertical: boolean): number {
	if (!(content instanceof HTMLElement)) return 0;
	let best = 0;
	let bestDistance = Infinity;
	slides(content).forEach((item, index) => {
		const distance = Math.abs(startOffset(content, item, vertical));
		if (distance < bestDistance) {
			best = index;
			bestDistance = distance;
		}
	});
	return best;
}

/** Scrolls the content so slide `index` sits at its start, smoothly unless reduced motion is on. */
export function scrollToSlide(content: Element | null, index: number, vertical: boolean): void {
	if (!(content instanceof HTMLElement)) return;
	const item = slides(content)[index];
	if (!item) return;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const offset = startOffset(content, item, vertical);
	const rtl = !vertical && getComputedStyle(content).direction === "rtl";
	content.scrollBy({ [vertical ? "top" : "left"]: rtl ? -offset : offset, behavior: reduce ? "auto" : "smooth" });
}

/**
 * How many slides a key moves: Left and Right (Up and Down when vertical), swapped right to left,
 * or 0 for any other key, a key with a modifier, or one typed into a field inside a slide.
 */
export function slideStep(key: string, target: EventTarget | null, modified: boolean, orientation: "horizontal" | "vertical"): number {
	if (modified) return 0;
	if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return 0;
	const vertical = orientation === "vertical";
	const [back, forward] = vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
	if (key !== back && key !== forward) return 0;
	const rtl = !vertical && target instanceof Element && getComputedStyle(target).direction === "rtl";
	return (key === forward) !== rtl ? 1 : -1;
}

/** Names each slide "N of M" for screen readers, unless it has a label of its own. */
export function labelSlides(content: Element | null): void {
	const items = slides(content);
	items.forEach((item, index) => {
		if (!item.hasAttribute("aria-label") || item.dataset["carouselLabel"] !== undefined) {
			item.setAttribute("aria-label", `${index + 1} of ${items.length}`);
			item.dataset["carouselLabel"] = "";
		}
	});
}

/** The last index the carousel can scroll to, given how many slides show at once. */
export function lastIndex(count: number, perView: number | "auto"): number {
	if (count === 0) return 0;
	return perView === "auto" ? count - 1 : Math.max(0, count - Math.floor(perView));
}

/** The state parts read where no Carousel provides one. */
export function emptyCarouselState(): {
	index: number;
	count: number;
	canPrev: boolean;
	canNext: boolean;
	vertical: boolean;
	layout: CarouselLayout;
	rotating: boolean;
} {
	return { index: 0, count: 0, canPrev: false, canNext: false, vertical: false, layout: { slidesPerView: 1, spacing: 16 }, rotating: false };
}
