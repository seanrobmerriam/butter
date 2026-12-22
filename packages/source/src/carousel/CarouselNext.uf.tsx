import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowRight01Icon } from "../icon/icons";
import { CarouselStateKey } from "./Carousel.uf.tsx";
import { emptyCarouselState } from "./scroll";
import { arrowClasses, arrowIconClasses, nextClasses } from "./styles";

export interface CarouselNextProps {
	/** The button's accessible name. */
	label?: string;
}

export default function CarouselNext({ label = "Next slide" }: CarouselNextProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed(() => emptyCarouselState());
	const carousel = inject(CarouselStateKey, none);
	return (
		<button
			type="button"
			class={[arrowClasses, nextClasses]}
			disabled={!carousel.value.canNext}
			data-carousel-next
			data-slot="carousel-next"
			aria-label={label}
		>
			{slots.default?.() ?? <HugeIcon icon={ArrowRight01Icon} class={arrowIconClasses} />}
		</button>
	);
}
