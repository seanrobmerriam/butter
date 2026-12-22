import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { CarouselStateKey } from "./Carousel.uf.tsx";
import { emptyCarouselState } from "./scroll";

// Set by the carousel's orientation rather than through context, so it holds in Astro too.
const classes =
	"flex snap-x snap-mandatory overflow-x-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden in-[[data-carousel][data-orientation=vertical]]:h-full in-[[data-carousel][data-orientation=vertical]]:flex-col in-[[data-carousel][data-orientation=vertical]]:snap-y in-[[data-carousel][data-orientation=vertical]]:overflow-x-hidden in-[[data-carousel][data-orientation=vertical]]:overflow-y-auto";

// The scroll container: slides snap to its start, sized by the carousel's slidesPerView. Screen
// readers announce a new slide, except while autoplay is turning them.
export default function CarouselContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const initial = computed(() => emptyCarouselState());
	const carousel = inject(CarouselStateKey, initial);
	const perView = computed(() => carousel.value.layout.slidesPerView);
	return (
		<div
			class={classes}
			style={{
				gap: `${carousel.value.layout.spacing}px`,
				"--carousel-slide":
					perView.value === "auto"
						? "auto"
						: `calc((100% - ${(perView.value - 1) * carousel.value.layout.spacing}px) / ${perView.value})`,
			}}
			data-carousel-content
			data-slot="carousel-content"
			aria-live={carousel.value.rotating ? "off" : "polite"}
		>
			{slots.default?.()}
		</div>
	);
}
