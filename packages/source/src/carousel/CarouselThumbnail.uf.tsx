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
			class="overflow-hidden rounded-md border-2 border-transparent transition-colors outline-none hover:border-muted-foreground/50 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[active=true]:border-primary"
			data-carousel-thumbnail
			data-slot="carousel-thumbnail"
			data-index={index}
			data-active={active.value ? "true" : "false"}
			aria-label={`Go to slide ${index + 1}`}
			aria-current={active.value ? "true" : undefined}
		>
			{slots.default?.()}
		</button>
	);
}
