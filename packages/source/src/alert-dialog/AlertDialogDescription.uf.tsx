import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { AlertDialogIdsKey } from "./AlertDialog.uf.tsx";

export default function AlertDialogDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(AlertDialogIdsKey);
	return (
		<div id={ids?.description} class="text-sm text-muted-foreground" data-alert-dialog-description data-slot="alert-dialog-description">
			{slots.default?.()}
		</div>
	);
}
