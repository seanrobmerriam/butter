import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { clickTarget } from "../lib/dom";
import { DialogIdsKey, DialogOpenKey } from "./Dialog.uf.tsx";

// A wrapper rather than a <button>, so `<DialogTrigger><Button /></DialogTrigger>` stays valid HTML.
export default function DialogTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DialogOpenKey, closed);
	const ids = inject(DialogIdsKey);
	return (
		<span
			data-dialog-trigger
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
