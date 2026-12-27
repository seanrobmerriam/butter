import { computed, defineOptions, inject, ref, watch } from "@uxfront/unframework";
import { RadioGroupContextKey, RadioGroupValueKey, type RadioGroupContext } from "./RadioGroup.uf.tsx";

export type RadioGroupItemSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface RadioGroupItemProps {
	value: string;
	/** Group name for standalone use outside a RadioGroup (which sets it automatically). */
	name?: string;
	disabled?: boolean;
	size?: RadioGroupItemSize;
}

const sizeStyles: Record<RadioGroupItemSize, string> = {
	xs: "size-3 after:size-1",
	sm: "size-3.5 after:size-1.5",
	default: "size-4 after:size-1.5",
	lg: "size-5 after:size-2",
	xl: "size-6 after:size-2.5",
};

export default function RadioGroupItem({ value, name, disabled = false, size = "default", ...rest }: RadioGroupItemProps) {
	// Attributes (id, aria-*) belong on the radio, so a Label's `for` names it.
	defineOptions({ inheritAttrs: false });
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
		<span
			class={[
				"relative inline-flex shrink-0 items-center justify-center rounded-full border border-input bg-background transition-colors",
				"has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background",
				"has-[:checked]:border-primary has-[:checked]:bg-primary has-[[aria-invalid=true]]:border-destructive-foreground",
				"has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
				"after:pointer-events-none after:rounded-full after:bg-primary-foreground after:content-[''] after:scale-0 after:transition-transform has-[:checked]:after:scale-100 motion-reduce:after:transition-none",
				sizeStyles[size],
			]}
			data-slot="radio-group-item"
			data-size={size}
			data-disabled={isDisabled.value ? "" : undefined}
		>
			<input
				type="radio"
				name={group.value?.name ?? name ?? ""}
				value={value}
				disabled={isDisabled.value}
				class="absolute inset-0 m-0 cursor-pointer appearance-none rounded-full outline-none disabled:cursor-not-allowed"
				v-model={picked.value}
				{...rest}
			/>
		</span>
	);
}
