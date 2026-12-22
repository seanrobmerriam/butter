import { computed, inject } from "@uxfront/unframework";
import { CommandDialogOpenKey } from "./CommandDialog.uf.tsx";

export default function CommandDialogOverlay() {
	const closed = computed(() => false);
	const open = inject(CommandDialogOpenKey, closed);
	return (
		<div
			class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=closed]:hidden"
			data-command-dialog-overlay
			data-slot="command-dialog-overlay"
			data-state={open.value ? "open" : "closed"}
			aria-hidden="true"
		/>
	);
}
