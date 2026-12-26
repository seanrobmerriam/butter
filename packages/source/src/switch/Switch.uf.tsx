import { defineModel } from "@uxfront/unframework";

export type SwitchSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface SwitchProps {
	/** Submits "on" or "off" under this name with a form. */
	name?: string;
	disabled?: boolean;
	size?: SwitchSize;
}

const trackSizes: Record<SwitchSize, string> = {
	xs: "h-4 w-7",
	sm: "h-5 w-9",
	default: "h-6 w-11",
	lg: "h-7 w-[3.25rem]",
	xl: "h-8 w-[3.75rem]",
};

// The thumb travels the track's width less its own, the other way in right-to-left pages.
const thumbSizes: Record<SwitchSize, string> = {
	xs: "size-3 data-[state=checked]:translate-x-3 rtl:data-[state=checked]:-translate-x-3",
	sm: "size-4 data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4",
	default: "size-5 data-[state=checked]:translate-x-5 rtl:data-[state=checked]:-translate-x-5",
	lg: "size-6 data-[state=checked]:translate-x-6 rtl:data-[state=checked]:-translate-x-6",
	xl: "size-7 data-[state=checked]:translate-x-7 rtl:data-[state=checked]:-translate-x-7",
};

/** An on/off switch (`v-model:checked`). */
export default function Switch({ name, disabled = false, size = "default" }: SwitchProps) {
	const checked = defineModel<boolean>("checked", { default: false });
	return (
		<button
			type="button"
			role="switch"
			aria-checked={checked.value ? "true" : "false"}
			data-state={checked.value ? "checked" : "unchecked"}
			disabled={disabled}
			data-slot="switch"
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			class={[
				"peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors motion-reduce:transition-none",
				"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
				"disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
				trackSizes[size],
			]}
			onClick={() => (checked.value = !checked.value)}
		>
			<span
				class={[
					"pointer-events-none block rounded-full bg-background shadow-lg ring-0 transition-transform motion-reduce:transition-none data-[state=unchecked]:translate-x-0",
					thumbSizes[size],
				]}
				data-slot="switch-thumb"
				data-state={checked.value ? "checked" : "unchecked"}
			/>
			{name ? <input type="hidden" name={name} value={checked.value ? "on" : "off"} data-slot="switch-input" /> : null}
		</button>
	);
}
