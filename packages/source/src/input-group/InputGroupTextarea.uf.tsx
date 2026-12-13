import { defineModel } from "@uxfront/unframework";

export interface InputGroupTextareaProps {
	placeholder?: string;
	disabled?: boolean;
	required?: boolean;
	name?: string;
	rows?: number;
}

export default function InputGroupTextarea({
	placeholder,
	disabled = false,
	required = false,
	name,
	rows = 4,
}: InputGroupTextareaProps) {
	const value = defineModel<string>("value", { default: "" });
	return (
		<textarea
			class="flex-1 min-w-0 w-full px-3 py-2 text-sm bg-transparent resize-none placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
			placeholder={placeholder}
			disabled={disabled}
			required={required}
			name={name}
			rows={rows}
			data-slot="input-group-control"
			v-model={value.value}
		/>
	);
}
