import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { clickTarget } from "../lib/dom";
import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog.uf.tsx";

// A wrapper rather than a <button>, so `<AlertDialogTrigger><Button /></AlertDialogTrigger>` stays valid HTML.
export default function AlertDialogTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(AlertDialogOpenKey, closed);
	const ids = inject(AlertDialogIdsKey);
	return (
		<span
			data-alert-dialog-trigger
			class="inline-block cursor-pointer"
			role="button"
			tabindex="0"
			aria-haspopup="dialog"
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={ids?.content}
			onKeydown={(event) => {
				if (event.key === "Enter" || event.key === " ") event.preventDefault();
				if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
			}}
		>
			{slots.default?.()}
		</span>
	);
}
