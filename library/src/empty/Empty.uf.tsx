import { defineSlots, type Element } from "@uxfront/unframework";

export default function Empty() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex w-full flex-col items-center justify-center gap-3 py-8 px-4 text-center">
			{slots.default?.()}
		</div>
	);
}
