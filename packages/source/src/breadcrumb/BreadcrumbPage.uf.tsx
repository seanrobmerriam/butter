import { defineSlots, type Element } from "@uxfront/unframework";

export default function BreadcrumbPage() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="font-normal text-foreground" role="link" aria-disabled="true" aria-current="page">
			{slots.default?.()}
		</span>
	);
}
