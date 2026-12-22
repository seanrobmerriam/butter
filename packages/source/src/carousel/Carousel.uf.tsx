import {
	computed,
	defineModel,
	defineSlots,
	onMounted,
	onUnmounted,
	provide,
	ref,
	useTemplateRef,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { cancelDefault, ownPart, ownTarget } from "../lib/dom";
import {
	currentLayout,
	labelSlides,
	lastIndex,
	slideStep,
	scrollToSlide,
	slides,
	visibleIndex,
	type CarouselBreakpointEntry,
	type CarouselLayout,
} from "./scroll";

export interface CarouselState {
	index: number;
	count: number;
	canPrev: boolean;
	canNext: boolean;
	vertical: boolean;
	layout: CarouselLayout;
	/** Autoplay is advancing the slides now (not paused, and reduced motion is off). */
	rotating: boolean;
}

export const CarouselStateKey: InjectionKey<ComputedRef<CarouselState>> = Symbol("butterui.carousel.state");

export interface CarouselProps {
	/** Names the carousel for screen readers. */
	label?: string;
	loop?: boolean;
	autoplay?: boolean;
	autoplayDelay?: number;
	pauseOnHover?: boolean;
	slidesPerView?: number | "auto";
	/** Gap between slides in px. */
	spacing?: number;
	orientation?: "horizontal" | "vertical";
	/** Responsive overrides by media query, applied in order: `[{ query: "(min-width: 768px)", options: { slidesPerView: 2 } }]`. */
	breakpoints?: CarouselBreakpointEntry[];
}

const scope = "[data-carousel]";

/**
 * A slide carousel on native scroll snapping, so it swipes and scrolls like the page. Its
 * CarouselPrevious/Next, CarouselDots and CarouselThumbnails move it, and so do Left and Right
 * (Up and Down when vertical) while focus is inside it; the current slide is `v-model:index`.
 * Autoplay pauses while the pointer is over it or focus is in it, and doesn't run with reduced motion.
 */
export default function Carousel({
	label = "Carousel",
	loop = false,
	autoplay = false,
	autoplayDelay = 4000,
	pauseOnHover = true,
	slidesPerView = 1,
	spacing = 16,
	orientation = "horizontal",
	breakpoints = [],
}: CarouselProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const index = defineModel<number>("index", { default: 0 });
	const root = useTemplateRef<HTMLDivElement>();
	const count = ref(0);
	const layout = ref<CarouselLayout>({ slidesPerView, spacing });
	const hovered = ref(false);
	const focused = ref(false);
	const reducedMotion = ref(false);
	const timer = ref<ReturnType<typeof setInterval> | null>(null);
	const vertical = computed(() => orientation === "vertical");
	const last = computed(() => lastIndex(count.value, layout.value.slidesPerView));
	const state = computed(
		(): CarouselState => ({
			index: index.value,
			count: count.value,
			canPrev: loop || index.value > 0,
			canNext: loop || index.value < last.value,
			vertical: vertical.value,
			layout: layout.value,
			rotating: autoplay && !reducedMotion.value && !focused.value && !(pauseOnHover && hovered.value),
		}),
	);

	provide(CarouselStateKey, state);

	function content(): HTMLElement | null {
		return ownPart(root.value, "[data-carousel-content]", scope);
	}

	// While a move scrolls smoothly to its slide, the slides it passes don't count as current.
	const settling = ref<number | null>(null);
	const settleTimer = ref<ReturnType<typeof setTimeout> | null>(null);

	function goTo(next: number) {
		const target = next > last.value ? (loop ? 0 : last.value) : next < 0 ? (loop ? last.value : 0) : next;
		index.value = target;
		settling.value = target;
		clearTimeout(settleTimer.value ?? undefined);
		settleTimer.value = setTimeout(() => {
			settling.value = null;
		}, 1000);
		scrollToSlide(content(), target, vertical.value);
	}

	function onScroll() {
		const seen = Math.min(visibleIndex(content(), vertical.value), last.value);
		if (settling.value !== null) {
			if (seen === settling.value) settling.value = null;
			return;
		}
		index.value = seen;
	}

	function onResize() {
		layout.value = currentLayout({ slidesPerView, spacing }, breakpoints);
		count.value = slides(content()).length;
		labelSlides(content());
	}

	// Left and Right (Up and Down when vertical) move the slides, swapped right to left; keys
	// typed into a field inside a slide are left alone.
	function onKeydown(event: KeyboardEvent) {
		const by = slideStep(event.key, event.target, event.altKey || event.ctrlKey || event.metaKey, orientation);
		if (by === 0) return;
		cancelDefault(event);
		goTo(index.value + by);
	}

	let keyTarget: HTMLElement | null = null;
	onMounted(() => {
		reducedMotion.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		onResize();
		content()?.addEventListener("scroll", onScroll, { passive: true });
		keyTarget = root.value;
		keyTarget?.addEventListener("keydown", onKeydown);
		window.addEventListener("resize", onResize);
		if (index.value > 0) scrollToSlide(content(), index.value, vertical.value);
		if (autoplay) {
			timer.value = setInterval(() => {
				if (state.value.rotating) goTo(index.value + 1);
			}, autoplayDelay);
		}
	});
	onUnmounted(() => {
		window.removeEventListener("resize", onResize);
		keyTarget?.removeEventListener("keydown", onKeydown);
		clearInterval(timer.value ?? undefined);
		clearTimeout(settleTimer.value ?? undefined);
	});

	function onClick(event: MouseEvent) {
		const target = event.target;
		const self = event.currentTarget;
		if (ownTarget(target, self, "[data-carousel-prev]", scope)) goTo(index.value - 1);
		else if (ownTarget(target, self, "[data-carousel-next]", scope)) goTo(index.value + 1);
		else {
			const jump = ownTarget(target, self, "[data-carousel-dot], [data-carousel-thumbnail]", scope)?.dataset["index"];
			if (jump !== undefined) goTo(Number(jump));
		}
	}

	return (
		<div
			ref={root}
			role="region"
			aria-roledescription="carousel"
			aria-label={label}
			class="relative"
			data-carousel
			data-slot="carousel"
			data-orientation={orientation}
			data-loop={loop ? "true" : undefined}
			data-autoplay={autoplay ? autoplayDelay : undefined}
			data-pause-on-hover={pauseOnHover ? "true" : "false"}
			data-slides-per-view={slidesPerView}
			data-spacing={spacing}
			data-breakpoints={breakpoints.length > 0 ? JSON.stringify(breakpoints) : undefined}
		>
			<div
				role="presentation"
				class="contents"
				onClick={(event) => onClick(event)}
				onMouseenter={() => (hovered.value = true)}
				onMouseleave={() => (hovered.value = false)}
				onFocusin={() => (focused.value = true)}
				onFocusout={(event) => (focused.value = event.relatedTarget instanceof Node && root.value !== null && root.value.contains(event.relatedTarget))}
			>
				{slots.default?.()}
			</div>
		</div>
	);
}
