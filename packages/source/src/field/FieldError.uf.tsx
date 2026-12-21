import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { FieldIdsKey } from "./Field.uf.tsx";

// Hidden until the parent Field is marked invalid. CSS reads the Field's data-invalid, so this
// works without the Field's context too (as in Astro).
export default function FieldError() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(FieldIdsKey);
	return (
		<p
			id={ids?.error}
			class="hidden text-sm font-medium text-destructive-foreground in-data-[invalid=true]:block"
			data-slot="field-error"
			role="alert"
		>
			{slots.default?.()}
		</p>
	);
}
