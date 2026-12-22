import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { SheetIdsKey } from "./Sheet.uf.tsx";

export default function SheetDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(SheetIdsKey);
	return (
		<p id={ids?.description} class="text-sm text-muted-foreground" data-sheet-description data-slot="sheet-description">
			{slots.default?.()}
		</p>
	);
}
