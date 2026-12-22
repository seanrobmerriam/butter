import { computed, inject } from "@uxfront/unframework";
import { CarouselStateKey } from "./Carousel.uf.tsx";
import { emptyCarouselState, lastIndex } from "./scroll";
import { dotClasses } from "./styles";

export interface CarouselDotsProps {
	/** How many dots; defaults to one per position the carousel can scroll to. */
	count?: number;
}

export default function CarouselDots({ count }: CarouselDotsProps) {
	const none = computed(() => emptyCarouselState());
	const carousel = inject(CarouselStateKey, none);
	const dots = computed(() => Array.from({ length: count ?? (carousel.value.count === 0 ? 0 : lastIndex(carousel.value.count, carousel.value.layout.slidesPerView) + 1) }, (_, index) => index));
	return (
		<div class="mt-4 flex items-center justify-center gap-2" data-carousel-dots data-slot="carousel-dots" data-count={count}>
			{dots.value.map((index) => (
				<button
					key={index}
					type="button"
					class={dotClasses}
					data-carousel-dot
					data-index={index}
					data-active={carousel.value.index === index ? "true" : "false"}
					aria-label={`Go to slide ${index + 1}`}
					aria-current={carousel.value.index === index ? "true" : undefined}
				/>
			))}
		</div>
	);
}
