import { computed, inject } from "@uxfront/unframework";
import { CarouselStateKey } from "./Carousel.uf.tsx";
import { emptyCarouselState } from "./scroll";

export interface CarouselDotsProps {
	/** How many dots; defaults to the number of slides. */
	count?: number;
}

export default function CarouselDots({ count }: CarouselDotsProps) {
	const none = computed(() => emptyCarouselState());
	const carousel = inject(CarouselStateKey, none);
	const dots = computed(() => Array.from({ length: count ?? carousel.value.count }, (_, index) => index));
	return (
		<div class="flex items-center justify-center gap-1.5 mt-4" data-carousel-dots>
			{dots.value.map((index) => (
				<button
					key={index}
					type="button"
					class="size-2 rounded-full bg-muted transition-colors data-[active]:bg-primary"
					data-carousel-dot
					data-index={index}
					data-active={carousel.value.index === index ? "true" : undefined}
					aria-label={`Go to slide ${index + 1}`}
					aria-current={carousel.value.index === index ? "true" : undefined}
				/>
			))}
		</div>
	);
}
