import { defineModel } from "@uxfront/unframework";

export interface SwitchProps {
	/** Submits "on" or "off" under this name with a form. */
	name?: string;
	disabled?: boolean;
}

/** An on/off switch (`v-model:checked`). */
export default function Switch({ name, disabled = false }: SwitchProps) {
	const checked = defineModel<boolean>("checked", { default: false });
	return (
		<button
			type="button"
			role="switch"
			aria-checked={checked.value ? "true" : "false"}
			data-state={checked.value ? "checked" : "unchecked"}
			disabled={disabled}
			data-switch
			class="peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input"
			onClick={() => (checked.value = !checked.value)}
		>
			<span
				class="pointer-events-none block size-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
				data-state={checked.value ? "checked" : "unchecked"}
			/>
			{name && checked.value ? <input type="hidden" name={name} value="on" data-switch-input /> : null}
			{name && !checked.value ? <input type="hidden" name={name} value="off" data-switch-input /> : null}
		</button>
	);
}
