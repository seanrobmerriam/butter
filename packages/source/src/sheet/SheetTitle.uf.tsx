import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { SheetIdsKey } from "./Sheet.uf.tsx";

export default function SheetTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(SheetIdsKey);
	return (
		<h2 id={ids?.title} class="text-lg font-semibold text-foreground" data-sheet-title>
			{slots.default?.()}
		</h2>
	);
}
