import { defineSlots, type Element } from "@uxfront/unframework";

export default function CarouselItem() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			role="group"
			aria-roledescription="slide"
			class="min-w-0 shrink-0 grow-0 basis-[var(--carousel-slide)] snap-start"
			data-carousel-item
			data-slot="carousel-item"
		>
			{slots.default?.()}
		</div>
	);
}
