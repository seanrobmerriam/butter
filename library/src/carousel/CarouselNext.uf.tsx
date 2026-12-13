import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowRight01Icon } from "../icon/icons";
import { CarouselStateKey } from "./Carousel.uf.tsx";
import { emptyCarouselState } from "./scroll";

export default function CarouselNext() {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed(() => emptyCarouselState());
	const carousel = inject(CarouselStateKey, none);
	return (
		<button
			type="button"
			class="absolute right-2 top-1/2 -translate-y-1/2 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 transition-colors"
			disabled={!carousel.value.canNext}
			data-carousel-next
			aria-label="Next slide"
		>
			{slots.default?.() ?? <HugeIcon icon={ArrowRight01Icon} class="size-4" />}
		</button>
	);
}
