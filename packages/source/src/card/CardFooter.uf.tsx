import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardFooter() {
	const slots = defineSlots<{ default?(): Element }>();
	// A footer given `border-t` gets the same space above its content as the card has below it.
	return (
		<div class="flex items-center px-(--card-p) [.border-t]:pt-(--card-p)" data-slot="card-footer">
			{slots.default?.()}
		</div>
	);
}
