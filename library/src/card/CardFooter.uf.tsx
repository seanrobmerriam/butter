import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardFooter() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="flex items-center p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0" data-slot="card-footer">
			{slots.default?.()}
		</div>
	);
}
