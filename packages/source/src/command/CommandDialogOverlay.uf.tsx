import { computed, inject } from "@uxfront/unframework";
import { CommandDialogOpenKey } from "./CommandDialog.uf.tsx";

export default function CommandDialogOverlay() {
	const closed = computed(() => false);
	const open = inject(CommandDialogOpenKey, closed);
	return (
		<div
			class={["fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm", open.value ? null : "hidden"]}
			data-command-dialog-overlay
			data-state={open.value ? "open" : "closed"}
			aria-hidden="true"
		/>
	);
}
