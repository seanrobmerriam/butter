import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { CarouselStateKey } from "./Carousel.uf.tsx";
import { emptyCarouselState } from "./scroll";

// The scroll container: slides snap to its start, sized by the carousel's slidesPerView.
export default function CarouselContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const initial = computed(() => emptyCarouselState());
	const carousel = inject(CarouselStateKey, initial);
	const perView = computed(() => carousel.value.layout.slidesPerView);
	return (
		<div
			class={[
				"flex snap-mandatory overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
				carousel.value.vertical ? "flex-col overflow-y-auto snap-y h-full" : "overflow-x-auto snap-x",
			]}
			style={{
				gap: `${carousel.value.layout.spacing}px`,
				"--carousel-slide":
					perView.value === "auto"
						? "auto"
						: `calc((100% - ${(perView.value - 1) * carousel.value.layout.spacing}px) / ${perView.value})`,
			}}
			data-carousel-content
		>
			{slots.default?.()}
		</div>
	);
}
