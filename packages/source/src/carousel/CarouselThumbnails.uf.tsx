import { defineSlots, type Element } from "@uxfront/unframework";

export default function CarouselThumbnails() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex items-center justify-center gap-2 mt-4" data-carousel-thumbnails>
			{slots.default?.()}
		</div>
	);
}
