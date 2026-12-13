import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardContent() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0" data-slot="card-content">
			{slots.default?.()}
		</div>
	);
}
