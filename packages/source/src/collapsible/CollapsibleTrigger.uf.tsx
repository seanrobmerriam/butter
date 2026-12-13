import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { clickTarget } from "../lib/dom";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible.uf.tsx";

// A wrapper rather than a <button>, so `<CollapsibleTrigger><Button /></CollapsibleTrigger>` stays valid HTML.
export default function CollapsibleTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(CollapsibleOpenKey, closed);
	const contentId = inject(CollapsibleContentIdKey);
	return (
		<span
			class="cursor-pointer"
			data-collapsible-trigger
			data-state={open.value ? "open" : "closed"}
			role="button"
			tabindex="0"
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
