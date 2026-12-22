import { computed, inject } from "@uxfront/unframework";
import { AlertDialogOpenKey } from "./AlertDialog.uf.tsx";

export default function AlertDialogOverlay() {
	const closed = computed(() => false);
	const open = inject(AlertDialogOpenKey, closed);
	return (
		<div
			class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=closed]:hidden"
			data-alert-dialog-overlay
			data-slot="alert-dialog-overlay"
			data-state={open.value ? "open" : "closed"}
			aria-hidden="true"
		/>
	);
}
