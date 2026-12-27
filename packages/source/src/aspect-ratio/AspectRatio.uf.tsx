import { defineSlots, type Element } from "@uxfront/unframework";

export interface AspectRatioProps {
	/** Width divided by height: a number such as `4 / 3`, or a CSS ratio string such as `"4 / 3"`. */
	ratio?: number | string;
}

export default function AspectRatio({ ratio = "16 / 9" }: AspectRatioProps) {
	const slots = defineSlots<{ default?(): Element }>();
	// `overflow-hidden` clips the content to the box, so a rounded class on the AspectRatio rounds
	// the content too. It also stops tall content from stretching the box past its ratio.
	return (
		<div class="relative w-full overflow-hidden" style={{ aspectRatio: `${ratio}` }} data-slot="aspect-ratio">
			{slots.default?.()}
		</div>
	);
}
