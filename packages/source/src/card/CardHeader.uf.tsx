import { defineSlots, type Element } from "@uxfront/unframework";

export default function CardHeader() {
	const slots = defineSlots<{ default?(): Element }>();
	// With a CardAction inside, the header gets a second column for it, beside the title and
	// description. `has-[…]` matches any descendant, so it still works when Angular wraps the action
	// in its host element. A header given `border-b` gets the card's padding below it.
	return (
		<div
			class="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-(--card-p) has-[[data-slot=card-action]]:grid-cols-[1fr_auto] [.border-b]:pb-(--card-p)"
			data-slot="card-header"
		>
			{slots.default?.()}
		</div>
	);
}
