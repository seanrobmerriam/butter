import { computed, defineModel } from "@uxfront/unframework";

export type InputType = "text" | "email" | "password" | "search" | "tel" | "url" | "number";

export type InputSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface InputProps {
	type?: InputType;
	placeholder?: string;
	disabled?: boolean;
	required?: boolean;
	name?: string;
	/** Height, padding and text size, matching Button's. */
	size?: InputSize;
}

const classes = [
	"block w-full py-1 leading-tight align-middle",
	"bg-transparent border border-input rounded-md",
	"placeholder:text-muted-foreground",
	"transition-[color,border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
	"focus:z-10 focus:border-ring focus:ring-[3px] focus:ring-ring/30 focus:outline-none",
	"aria-invalid:border-destructive-foreground focus:aria-invalid:border-destructive-foreground focus:aria-invalid:ring-destructive-foreground/20",
	"file:border-0 file:bg-transparent file:font-medium file:text-foreground",
	"disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
].join(" ");

const sizeStyles: Record<InputSize, string> = {
  xs: "h-7 px-2.5 text-xs",
  sm: "h-8 px-3 text-sm",
  default: "h-9 px-4 text-sm",
  lg: "h-10 px-4 text-base",
  xl: "h-11 px-5 text-base",
};

export default function Input({ type = "text", placeholder, disabled = false, required = false, name, size = "default" }: InputProps) {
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
					class={[classes, sizeStyles[size]]}
					data-slot="input"
					data-size={size}
					placeholder={placeholder}
					disabled={disabled}
					required={required}
					name={name}
					v-model={numberValue.value}
				/>
			) : (
				<input
					type={textType.value}
					class={[classes, sizeStyles[size]]}
					data-slot="input"
					data-size={size}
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
