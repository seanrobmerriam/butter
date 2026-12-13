import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { clickTarget } from "../lib/dom";
import { SheetIdsKey, SheetOpenKey } from "./Sheet.uf.tsx";

// A wrapper rather than a <button>, so `<SheetTrigger><Button /></SheetTrigger>` stays valid HTML.
export default function SheetTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(SheetOpenKey, closed);
	const ids = inject(SheetIdsKey);
	return (
		<span
			data-sheet-trigger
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
