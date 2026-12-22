import { defineSlots, type Element } from "@uxfront/unframework";

export default function CarouselThumbnails() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="mt-4 flex items-center justify-center gap-2" data-carousel-thumbnails data-slot="carousel-thumbnails">
			{slots.default?.()}
		</div>
	);
}
