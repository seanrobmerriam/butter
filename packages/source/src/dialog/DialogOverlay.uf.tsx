import { computed, inject } from "@uxfront/unframework";
import { DialogOpenKey } from "./Dialog.uf.tsx";

export default function DialogOverlay() {
	const closed = computed(() => false);
	const open = inject(DialogOpenKey, closed);
	return (
		<div
			class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=closed]:hidden"
			data-dialog-overlay
			data-slot="dialog-overlay"
			data-state={open.value ? "open" : "closed"}
			aria-hidden="true"
		/>
	);
}
