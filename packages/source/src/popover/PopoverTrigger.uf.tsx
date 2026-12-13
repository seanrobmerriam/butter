import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { clickTarget } from "../lib/dom";
import { PopoverContentIdKey, PopoverOpenKey } from "./Popover.uf.tsx";

// A wrapper rather than a <button>, so `<PopoverTrigger><Button /></PopoverTrigger>` stays valid HTML.
export default function PopoverTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(PopoverOpenKey, closed);
	const contentId = inject(PopoverContentIdKey);
	return (
		<span
			class="inline-block cursor-pointer"
			data-popover-trigger
			role="button"
			tabindex="0"
			aria-haspopup="dialog"
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={contentId}
			onKeydown={(event) => {
				if (event.key === "Enter" || event.key === " ") event.preventDefault();
				if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
			}}
		>
			{slots.default?.()}
		</span>
	);
}
