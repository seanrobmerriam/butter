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

/** The slide nearest the start of the content's scroll. */
export function visibleIndex(content: Element | null, vertical: boolean): number {
	if (!(content instanceof HTMLElement)) return 0;
	const items = slides(content);
	const position = vertical ? content.scrollTop : content.scrollLeft;
	let best = 0;
	items.forEach((item, index) => {
		const offset = vertical ? item.offsetTop - content.offsetTop : item.offsetLeft - content.offsetLeft;
		const bestItem = items[best];
		const bestOffset = bestItem ? (vertical ? bestItem.offsetTop - content.offsetTop : bestItem.offsetLeft - content.offsetLeft) : 0;
		if (Math.abs(offset - position) < Math.abs(bestOffset - position)) best = index;
	});
	return best;
}

/** Scrolls the content so slide `index` sits at its start. */
export function scrollToSlide(content: Element | null, index: number, vertical: boolean): void {
	if (!(content instanceof HTMLElement)) return;
	const item = slides(content)[index];
	if (!item) return;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const offset = vertical ? item.offsetTop - content.offsetTop : item.offsetLeft - content.offsetLeft;
	content.scrollTo({ [vertical ? "top" : "left"]: offset, behavior: reduce ? "auto" : "smooth" });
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
} {
	return { index: 0, count: 0, canPrev: false, canNext: false, vertical: false, layout: { slidesPerView: 1, spacing: 16 } };
}
