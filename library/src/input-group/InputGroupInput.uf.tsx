import { computed, defineModel } from "@uxfront/unframework";

export type InputGroupInputType = "text" | "email" | "password" | "search" | "tel" | "url" | "number";

export interface InputGroupInputProps {
	type?: InputGroupInputType;
	placeholder?: string;
	disabled?: boolean;
	required?: boolean;
	name?: string;
}

export default function InputGroupInput({
	type = "text",
	placeholder,
	disabled = false,
	required = false,
	name,
}: InputGroupInputProps) {
	/** The text, for every type but `number`. */
	const value = defineModel<string>("value", { default: "" });
	/** The number, for `type="number"`: bind it with `v-model:numberValue`. */
	const numberValue = defineModel<number>("numberValue");
	const textType = computed((): "text" | "email" | "password" | "search" | "tel" | "url" => {
		const current = type;
		return current === "number" ? "text" : current;
	});

	// `v-model` binds a number input apart from the text types, so each gets its own branch.
	return (
		<>
			{type === "number" ? (
				<input
					type="number"
					class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
					placeholder={placeholder}
					disabled={disabled}
					required={required}
					name={name}
					data-slot="input-group-control"
					v-model={numberValue.value}
				/>
			) : (
				<input
					type={textType.value}
					class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
					placeholder={placeholder}
					disabled={disabled}
					required={required}
					name={name}
					data-slot="input-group-control"
					v-model={value.value}
				/>
			)}
		</>
	);
}
