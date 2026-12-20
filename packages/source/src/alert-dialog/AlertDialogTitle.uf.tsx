import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { AlertDialogIdsKey } from "./AlertDialog.uf.tsx";

export default function AlertDialogTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(AlertDialogIdsKey);
	return (
		<h2 id={ids?.title} class="text-lg font-semibold leading-tight" data-alert-dialog-title data-slot="alert-dialog-title">
			{slots.default?.()}
		</h2>
	);
}
