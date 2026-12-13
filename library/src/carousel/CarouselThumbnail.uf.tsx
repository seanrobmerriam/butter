import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { CarouselStateKey } from "./Carousel.uf.tsx";
import { emptyCarouselState } from "./scroll";

export interface CarouselThumbnailProps {
	/** The slide it shows, from 0. */
	index: number;
}

export default function CarouselThumbnail({ index }: CarouselThumbnailProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed(() => emptyCarouselState());
	const carousel = inject(CarouselStateKey, none);
	const active = computed(() => carousel.value.index === index);
	return (
		<button
			type="button"
			class="overflow-hidden rounded-md border-2 border-transparent transition-colors hover:border-muted-foreground/50 data-[active]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
			data-carousel-thumbnail
			data-index={index}
			data-active={active.value ? "true" : undefined}
			aria-label={`Go to slide ${index + 1}`}
			aria-current={active.value ? "true" : undefined}
		>
			{slots.default?.()}
		</button>
	);
}
