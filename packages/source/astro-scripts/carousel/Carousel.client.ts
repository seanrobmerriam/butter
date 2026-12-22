// Browser behaviour for the Astro Carousel, which renders on the server only. Its parts can't share
// the layout or the current slide through context there, so this runs the carousel as the other
// frameworks do: it sizes the slides from `slidesPerView`, `spacing` and `breakpoints`, builds the
// dots, moves on previous, next, a dot, a thumbnail or the arrow keys, follows swipes and scrolls,
// disables the arrows at the ends unless it loops, and runs autoplay, paused while the pointer is
// over it or focus is in it and off with reduced motion. Each change of slide dispatches an
// `indexchange` event with `{ index }`. The build inlines this after every Carousel. It sets up each
// one once, and again after Astro's client-side navigations.
import {
	currentLayout,
	labelSlides,
	lastIndex,
	scrollToSlide,
	slideStep,
	slides,
	visibleIndex,
	type CarouselBreakpointEntry,
} from "../../src/carousel/scroll";
import { dotClasses } from "../../src/carousel/styles";
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="carousel"]:not([data-carousel-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.carouselReady = "";
		const own = (selector: string) =>
			[...root.querySelectorAll<HTMLElement>(selector)].filter((part) => part.closest("[data-carousel]") === root);
		const content = own("[data-carousel-content]")[0];
		if (!content) continue;
		const prevs = own("[data-carousel-prev]") as HTMLButtonElement[];
		const nexts = own("[data-carousel-next]") as HTMLButtonElement[];
		const dotsBoxes = own("[data-carousel-dots]");
		const thumbnails = own("[data-carousel-thumbnail]");
		const orientation = root.dataset.orientation === "vertical" ? "vertical" : "horizontal";
		const vertical = orientation === "vertical";
		const loop = root.dataset.loop === "true";
		const autoplayDelay = Number(root.dataset.autoplay ?? "0");
		const pauseOnHover = root.dataset.pauseOnHover !== "false";
		const perViewAttribute = root.dataset.slidesPerView ?? "1";
		const base = {
			slidesPerView: perViewAttribute === "auto" ? ("auto" as const) : Number(perViewAttribute),
			spacing: Number(root.dataset.spacing ?? "16"),
		};
		let breakpoints: CarouselBreakpointEntry[] = [];
		try {
			breakpoints = JSON.parse(root.dataset.breakpoints ?? "[]") as CarouselBreakpointEntry[];
		} catch {
			breakpoints = [];
		}
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let index = 0;
		let count = 0;
		let last = 0;
		let hovered = false;
		let focused = false;
		const rotating = () => autoplayDelay > 0 && !reducedMotion && !focused && !(pauseOnHover && hovered);

		function dots(): HTMLElement[] {
			return dotsBoxes.flatMap((box) => [...box.querySelectorAll<HTMLElement>("[data-carousel-dot]")]);
		}

		function layout() {
			const current = currentLayout(base, breakpoints);
			const perView = current.slidesPerView;
			content!.style.gap = `${current.spacing}px`;
			content!.style.setProperty(
				"--carousel-slide",
				perView === "auto" ? "auto" : `calc((100% - ${(perView - 1) * current.spacing}px) / ${perView})`,
			);
			count = slides(content).length;
			last = lastIndex(count, perView);
			labelSlides(content);
			for (const box of dotsBoxes) {
				const wanted = Number(box.dataset.count ?? (count === 0 ? 0 : last + 1));
				// Drop the dots this script built past the count, as a breakpoint shows more slides at once.
				for (const extra of box.querySelectorAll<HTMLElement>("[data-carousel-dot][data-built]")) {
					if (Number(extra.dataset.index) >= wanted) extra.remove();
				}
				const existing = box.querySelectorAll("[data-carousel-dot]").length;
				for (let dot = existing; dot < wanted; dot++) {
					const button = document.createElement("button");
					button.type = "button";
					button.className = dotClasses;
					button.dataset.carouselDot = "";
					button.dataset.built = "";
					button.dataset.index = String(dot);
					button.setAttribute("aria-label", `Go to slide ${dot + 1}`);
					box.append(button);
				}
			}
			render();
		}

		function render() {
			for (const button of prevs) button.disabled = !(loop || index > 0);
			for (const button of nexts) button.disabled = !(loop || index < last);
			for (const part of [...dots(), ...thumbnails]) {
				const active = Number(part.dataset.index) === index;
				part.dataset.active = String(active);
				if (active) part.setAttribute("aria-current", "true");
				else part.removeAttribute("aria-current");
			}
			content!.setAttribute("aria-live", rotating() ? "off" : "polite");
		}

		function setIndex(next: number) {
			if (next === index) return;
			index = next;
			render();
			root.dispatchEvent(new CustomEvent("indexchange", { bubbles: true, detail: { index } }));
		}

		// While a move scrolls smoothly to its slide, the slides it passes don't count as current.
		let settling: number | null = null;
		let settleTimer: ReturnType<typeof setTimeout> | undefined;

		function goTo(next: number) {
			const target = next > last ? (loop ? 0 : last) : next < 0 ? (loop ? last : 0) : next;
			setIndex(target);
			settling = target;
			clearTimeout(settleTimer);
			settleTimer = setTimeout(() => (settling = null), 1000);
			scrollToSlide(content, target, vertical);
		}

		root.addEventListener("click", (event) => {
			const target = event.target instanceof Element ? event.target : null;
			const part = target?.closest<HTMLElement>("[data-carousel-prev], [data-carousel-next], [data-carousel-dot], [data-carousel-thumbnail]");
			if (!part || part.closest("[data-carousel]") !== root) return;
			if (part.hasAttribute("data-carousel-prev")) goTo(index - 1);
			else if (part.hasAttribute("data-carousel-next")) goTo(index + 1);
			else goTo(Number(part.dataset.index));
		});
		root.addEventListener("keydown", (event) => {
			const by = slideStep(event.key, event.target, event.altKey || event.ctrlKey || event.metaKey, orientation);
			if (by === 0) return;
			event.preventDefault();
			goTo(index + by);
		});
		content.addEventListener(
			"scroll",
			() => {
				const seen = Math.min(visibleIndex(content, vertical), last);
				if (settling !== null) {
					if (seen === settling) settling = null;
					return;
				}
				setIndex(seen);
			},
			{ passive: true },
		);
		root.addEventListener("mouseenter", () => {
			hovered = true;
			render();
		});
		root.addEventListener("mouseleave", () => {
			hovered = false;
			render();
		});
		root.addEventListener("focusin", () => {
			focused = true;
			render();
		});
		root.addEventListener("focusout", (event) => {
			focused = event.relatedTarget instanceof Node && root.contains(event.relatedTarget);
			render();
		});
		window.addEventListener("resize", layout);
		if (autoplayDelay > 0) {
			const timer = setInterval(() => {
				if (!root.isConnected) clearInterval(timer);
				else if (rotating()) goTo(index + 1);
			}, autoplayDelay);
		}
		layout();
	}
}

setUp();
const flag = "__butteruiCarousel";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
