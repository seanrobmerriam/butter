import {
	computed,
	defineSlots,
	onMounted,
	provide,
	useId,
	useTemplateRef,
	watch,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { wireFieldControl } from "./field-control";

export interface FieldProps {
	/** Marks the field invalid: sets aria-invalid on the control and shows FieldError. */
	invalid?: boolean;
}

export interface FieldIds {
	control: string;
	description: string;
	error: string;
}

export const FieldIdsKey: InjectionKey<FieldIds> = Symbol("astroaccess.field.ids");
export const FieldInvalidKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.field.invalid");

export default function Field({ invalid = false }: FieldProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const root = useTemplateRef<HTMLDivElement>();
	const id = useId();
	const ids: FieldIds = { control: `${id}-control`, description: `${id}-description`, error: `${id}-error` };
	const isInvalid = computed(() => invalid);

	provide(FieldIdsKey, ids);
	provide(FieldInvalidKey, isInvalid);

	// The control is whatever input the caller puts in the field, so its id and aria attributes are
	// wired once it's in the page, and again when `invalid` changes.
	onMounted(() => {
		if (root.value) wireFieldControl(root.value, ids, invalid);
	});
	watch(
		() => invalid,
		(value) => {
			if (root.value) wireFieldControl(root.value, ids, value);
		},
		{ flush: "post" },
	);

	return (
		<div ref={root} class="grid gap-2" data-field data-invalid={isInvalid.value ? "true" : undefined}>
			{slots.default?.()}
		</div>
	);
}
