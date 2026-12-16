import { defineModel } from "@uxfront/unframework";

export interface TextareaProps {
	placeholder?: string;
	disabled?: boolean;
	required?: boolean;
	invalid?: boolean;
	name?: string;
	rows?: number;
}

export default function Textarea({
	placeholder,
	disabled = false,
	required = false,
	invalid = false,
	name,
	rows = 4,
}: TextareaProps) {
	const value = defineModel<string>("value", { default: "" });
	return (
		<textarea
			class={[
				"flex min-h-[80px] w-full rounded-lg border bg-background px-3 py-2 text-sm",
				"ring-offset-background placeholder:text-muted-foreground",
				"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
				"disabled:cursor-not-allowed disabled:opacity-50",
				invalid ? "border-destructive focus-visible:ring-destructive" : "border-input focus-visible:ring-ring",
				"aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
			]}
			placeholder={placeholder}
			disabled={disabled}
			required={required}
			aria-invalid={invalid ? "true" : undefined}
			name={name}
			rows={rows}
			v-model={value.value}
		/>
	);
}
