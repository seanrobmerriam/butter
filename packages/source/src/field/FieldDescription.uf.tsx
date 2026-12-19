import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { FieldIdsKey } from "./Field.uf.tsx";

export default function FieldDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(FieldIdsKey);
	return (
		<p id={ids?.description} class="text-sm text-muted-foreground" data-slot="field-description">
			{slots.default?.()}
		</p>
	);
}
