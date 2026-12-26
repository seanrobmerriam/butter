import { defineModel } from "@uxfront/unframework";

export type TextareaSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface TextareaProps {
	placeholder?: string;
	disabled?: boolean;
	required?: boolean;
	/** Marks the value as wrong: a destructive border, and `aria-invalid` for screen readers. */
	invalid?: boolean;
	name?: string;
	/** The visible lines; with `autoResize`, the fewest it shows. */
	rows?: number;
	/** Padding and text size, matching Input's. */
	size?: TextareaSize;
	/** Grows with its content instead of scrolling, in browsers that support `field-sizing`. */
	autoResize?: boolean;
}

// The minimum height is `rows` lines plus the padding and borders, so an auto-resizing textarea
// (whose content decides its height) never starts shorter than `rows`.
const sizeStyles: Record<TextareaSize, string> = {
	xs: "px-2.5 py-1 text-xs min-h-[calc(var(--textarea-rows)*1lh+10px)]",
	sm: "px-3 py-1.5 text-sm min-h-[calc(var(--textarea-rows)*1lh+14px)]",
	default: "px-4 py-2 text-sm min-h-[calc(var(--textarea-rows)*1lh+18px)]",
	lg: "px-4 py-2.5 text-base min-h-[calc(var(--textarea-rows)*1lh+22px)]",
	xl: "px-5 py-3 text-base min-h-[calc(var(--textarea-rows)*1lh+26px)]",
};

export default function Textarea({
	placeholder,
	disabled = false,
	required = false,
	invalid = false,
	name,
	rows = 4,
	size = "default",
	autoResize = false,
}: TextareaProps) {
	const value = defineModel<string>("value", { default: "" });
	return (
		<textarea
			class={[
				"block w-full rounded-md border border-input bg-transparent leading-normal",
				"placeholder:text-muted-foreground",
				"transition-[color,border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
				"focus:border-ring focus:ring-[3px] focus:ring-ring/30 focus:outline-none",
				"aria-invalid:border-destructive-foreground focus:aria-invalid:border-destructive-foreground focus:aria-invalid:ring-destructive-foreground/20",
				"disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
				sizeStyles[size],
				autoResize ? "field-sizing-content resize-none" : "resize-y",
			]}
			data-slot="textarea"
			data-size={size}
			data-invalid={invalid ? "" : undefined}
			style={{ "--textarea-rows": `${rows}` }}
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
