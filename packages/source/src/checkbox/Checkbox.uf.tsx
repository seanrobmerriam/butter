import { defineModel, defineOptions, onMounted, useTemplateRef, watch } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { MinusSignIcon, Tick02Icon } from "../icon/icons";

export type CheckboxSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface CheckboxProps {
	disabled?: boolean;
	required?: boolean;
	name?: string;
	/** Submitted with the form when checked (default "on", as the browser does). */
	value?: string;
	/** Shows a dash for a partly checked state, such as a "select all" box. Clicking clears it. */
	indeterminate?: boolean;
	size?: CheckboxSize;
}

const inputClasses = [
	"peer shrink-0 appearance-none rounded-sm border border-input bg-background",
	"cursor-pointer transition-colors",
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
	"disabled:cursor-not-allowed disabled:opacity-50",
	"checked:bg-primary checked:border-primary indeterminate:bg-primary indeterminate:border-primary",
	"aria-invalid:border-destructive-foreground",
].join(" ");

const boxSizes: Record<CheckboxSize, string> = {
	xs: "size-3",
	sm: "size-3.5",
	default: "size-4",
	lg: "size-5",
	xl: "size-6",
};

const iconSizes: Record<CheckboxSize, string> = {
	xs: "size-2.5",
	sm: "size-3",
	default: "size-3",
	lg: "size-4",
	xl: "size-5",
};

// The icons show from the wrapper's state (`group-has-*`) rather than as the input's siblings, since
// in Angular each icon sits inside its component's host element.
export default function Checkbox({
	disabled = false,
	required = false,
	name,
	value = "on",
	indeterminate = false,
	size = "default",
	...rest
}: CheckboxProps) {
	// Attributes (id, class, aria-*) belong on the input, not the wrapper.
	defineOptions({ inheritAttrs: false });
	const checked = defineModel<boolean>("checked", { default: false });
	// `indeterminate` is a DOM property with no attribute, so it's set once the input exists.
	const input = useTemplateRef<HTMLInputElement>();

	onMounted(() => {
		if (input.value) input.value.indeterminate = indeterminate;
	});
	watch(
		() => indeterminate,
		(next) => {
			if (input.value) input.value.indeterminate = next;
		},
		{ flush: "post" },
	);

	return (
		<span
			class="group relative inline-flex items-center justify-center"
			data-slot="checkbox"
			data-size={size}
			data-disabled={disabled ? "" : undefined}
		>
			<input
				ref={input}
				type="checkbox"
				name={name}
				value={value}
				disabled={disabled}
				required={required}
				class={[inputClasses, boxSizes[size]]}
				data-indeterminate={indeterminate ? "" : undefined}
				v-model={checked.value}
				{...rest}
			/>
			<HugeIcon
				icon={Tick02Icon}
				class={[
					"pointer-events-none absolute text-primary-foreground opacity-0 transition-opacity group-has-checked:opacity-100 group-has-indeterminate:opacity-0",
					iconSizes[size],
				]}
			/>
			<HugeIcon
				icon={MinusSignIcon}
				class={[
					"pointer-events-none absolute text-primary-foreground opacity-0 transition-opacity group-has-indeterminate:opacity-100",
					iconSizes[size],
				]}
			/>
		</span>
	);
}
