import { computed, inject } from "@uxfront/unframework";
import { DialogOpenKey } from "./Dialog.uf.tsx";

export default function DialogOverlay() {
	const closed = computed(() => false);
	const open = inject(DialogOpenKey, closed);
	return (
		<div
			class={["fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm transition-opacity", open.value ? null : "hidden"]}
			data-dialog-overlay
			data-state={open.value ? "open" : "closed"}
			aria-hidden="true"
		/>
	);
}
