import { defineModel, defineOptions } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Tick02Icon } from "../icon/icons";

export interface CheckboxProps {
	disabled?: boolean;
	required?: boolean;
	name?: string;
	/** Submitted with the form when checked (default "on", as the browser does). */
	value?: string;
}

const inputClasses = [
	"peer size-4 shrink-0 appearance-none rounded-sm border border-border bg-background",
	"cursor-pointer transition-colors",
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
	"disabled:cursor-not-allowed disabled:opacity-50",
	"checked:bg-primary checked:border-primary",
	"aria-invalid:border-destructive",
].join(" ");

export default function Checkbox({ disabled = false, required = false, name, value = "on", ...rest }: CheckboxProps) {
	// Attributes (id, class, aria-*) belong on the input, not the wrapper.
	defineOptions({ inheritAttrs: false });
	const checked = defineModel<boolean>("checked", { default: false });

	return (
		<span class="relative inline-flex items-center justify-center">
			<input
				type="checkbox"
				name={name}
				value={value}
				disabled={disabled}
				required={required}
				class={inputClasses}
				v-model={checked.value}
				{...rest}
			/>
			<HugeIcon
				icon={Tick02Icon}
				class="pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity"
			/>
		</span>
	);
}
