import { computed, inject, ref, watch } from "@uxfront/unframework";
import { RadioGroupContextKey, RadioGroupValueKey, type RadioGroupContext } from "./RadioGroup.uf.tsx";

export interface RadioGroupItemProps {
	value: string;
	/** Group name for standalone use outside a RadioGroup (which sets it automatically). */
	name?: string;
	disabled?: boolean;
}

export default function RadioGroupItem({ value, name, disabled = false }: RadioGroupItemProps) {
	const none = computed(() => "");
	const groupValue = inject(RadioGroupValueKey, none);
	const alone = computed((): RadioGroupContext | undefined => undefined);
	const group = inject(RadioGroupContextKey, alone);
	/** The radio's own binding: the group's value, which the radio's change reports back to the group. */
	const picked = ref(groupValue.value);
	const isDisabled = computed(() => disabled || (group.value?.disabled ?? false));

	watch(() => groupValue.value, (next) => {
		picked.value = next;
	});

	return (
		<label
			class="aspect-square size-4 shrink-0 rounded-full border border-input cursor-pointer ring-offset-background transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 has-[:checked]:border-primary"
			data-radio-group-item
			data-disabled={isDisabled.value ? "true" : undefined}
		>
			<input
				type="radio"
				name={group.value?.name ?? name ?? ""}
				value={value}
				disabled={isDisabled.value}
				class="peer sr-only"
				v-model={picked.value}
			/>
			<span class="flex items-center justify-center size-full rounded-full after:content-[''] after:block after:size-2 after:rounded-full after:bg-primary after:scale-0 after:transition-transform peer-checked:after:scale-100" />
		</label>
	);
}
