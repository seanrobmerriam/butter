import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { DialogIdsKey } from "./Dialog.uf.tsx";

export default function DialogDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(DialogIdsKey);
	return (
		<div id={ids?.description} class="text-sm text-muted-foreground" data-dialog-description data-slot="dialog-description">
			{slots.default?.()}
		</div>
	);
}
