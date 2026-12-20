import { defineSlots, type Element } from "@uxfront/unframework";

/** The current page, the last item of the trail. It isn't a link. */
export default function BreadcrumbPage() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="font-normal text-foreground" aria-current="page" data-slot="breadcrumb-page">
			{slots.default?.()}
		</span>
	);
}
