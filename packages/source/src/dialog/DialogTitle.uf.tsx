import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { DialogIdsKey } from "./Dialog.uf.tsx";

export default function DialogTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(DialogIdsKey);
	return (
		<h2 id={ids?.title} class="text-lg font-semibold leading-tight tracking-tight" data-dialog-title data-slot="dialog-title">
			{slots.default?.()}
		</h2>
	);
}
