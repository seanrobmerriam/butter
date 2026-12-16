import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { FieldIdsKey, FieldInvalidKey } from "./Field.uf.tsx";

// Hidden until the parent Field is marked invalid.
export default function FieldError() {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(FieldIdsKey);
	const valid = computed(() => false);
	const invalid = inject(FieldInvalidKey, valid);
	return (
		<p
			id={ids?.error}
			class={["text-sm font-medium text-destructive", invalid.value ? null : "hidden"]}
			data-field-error
			role="alert"
		>
			{slots.default?.()}
		</p>
	);
}
