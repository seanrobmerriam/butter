import { computed, defineModel } from "@uxfront/unframework";

export type InputType = "text" | "email" | "password" | "search" | "tel" | "url" | "number";

export interface InputProps {
	type?: InputType;
	placeholder?: string;
	disabled?: boolean;
	required?: boolean;
	name?: string;
}

const classes = [
	"block w-full h-9 px-4 py-2 text-sm leading-tight align-middle",
	"bg-transparent border border-input rounded-md",
	"placeholder:text-muted-foreground",
	"transition duration-300 ease-in-out",
	"focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/5 focus:outline-none",
	"aria-invalid:border-destructive focus:aria-invalid:border-destructive focus:aria-invalid:ring-destructive/10",
	"file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
	"disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
].join(" ");

export default function Input({ type = "text", placeholder, disabled = false, required = false, name }: InputProps) {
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
					class={classes}
					placeholder={placeholder}
					disabled={disabled}
					required={required}
					name={name}
					v-model={numberValue.value}
				/>
			) : (
				<input
					type={textType.value}
					class={classes}
					placeholder={placeholder}
					disabled={disabled}
					required={required}
					name={name}
					v-model={value.value}
				/>
			)}
		</>
	);
}
