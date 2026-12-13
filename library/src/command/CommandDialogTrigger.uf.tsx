import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { clickTarget } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog.uf.tsx";

// A wrapper rather than a <button>, so `<CommandDialogTrigger><Button /></CommandDialogTrigger>` stays valid HTML.
export default function CommandDialogTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(CommandDialogOpenKey, closed);
	const ids = inject(CommandDialogIdsKey);
	return (
		<span
			data-command-dialog-trigger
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
