import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowLeft01Icon } from "../icon/icons";
import { CarouselStateKey } from "./Carousel.uf.tsx";
import { emptyCarouselState } from "./scroll";
import { arrowClasses, arrowIconClasses, previousClasses } from "./styles";

export interface CarouselPreviousProps {
	/** The button's accessible name. */
	label?: string;
}

export default function CarouselPrevious({ label = "Previous slide" }: CarouselPreviousProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed(() => emptyCarouselState());
	const carousel = inject(CarouselStateKey, none);
	return (
		<button
			type="button"
			class={[arrowClasses, previousClasses]}
			disabled={!carousel.value.canPrev}
			data-carousel-prev
			data-slot="carousel-previous"
			aria-label={label}
		>
			{slots.default?.() ?? <HugeIcon icon={ArrowLeft01Icon} class={arrowIconClasses} />}
		</button>
	);
}
