import { defineSlots, type Element } from "@uxfront/unframework";

export interface AspectRatioProps {
	/** Width divided by height (default 16 / 9). */
	ratio?: number;
}

export default function AspectRatio({ ratio = 1.7777777777777777 }: AspectRatioProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="relative w-full" style={{ paddingBottom: `${100 / ratio}%` }}>
			<div class="absolute inset-0">{slots.default?.()}</div>
		</div>
	);
}
