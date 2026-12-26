import { defineModel } from "@uxfront/unframework";

// A disabled option or group isn't offered yet: Unframework 0.7 doesn't bind `disabled` on an
// <option> or <optgroup>, since the targets set it at different times (it lands with form state).
export interface SelectOptionData {
	value: string;
	label: string;
}

export interface SelectGroupData {
	label: string;
	options: SelectOptionData[];
}

export interface SelectProps {
	/** Options outside any group. They come before the groups. */
	options?: SelectOptionData[];
	/** Options in an <optgroup> each. */
	groups?: SelectGroupData[];
	name?: string;
	disabled?: boolean;
	required?: boolean;
	/** Shown, disabled, while no option is chosen. */
	placeholder?: string;
	/** Height, padding and text size, matching Input's. */
	size?: SelectSize;
}

export type SelectSize = "xs" | "sm" | "default" | "lg" | "xl";

const classes = [
	"block w-full rounded-md border border-input bg-background leading-tight",
	"transition-[color,border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
	"focus:z-10 focus:border-ring focus:ring-[3px] focus:ring-ring/30 focus:outline-none",
	"aria-invalid:border-destructive-foreground focus:aria-invalid:border-destructive-foreground focus:aria-invalid:ring-destructive-foreground/20",
	"disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
	// While the placeholder is chosen, the field shows it muted; the options keep the text colour.
	"has-[option[value='']:checked]:text-muted-foreground [&_option]:text-foreground",
].join(" ");

// Heights match Input's. The browser draws the arrow, in the page's colour scheme.
const sizeStyles: Record<SelectSize, string> = {
	xs: "h-7 px-2 text-xs",
	sm: "h-8 px-2.5 text-sm",
	default: "h-9 px-3 text-sm",
	lg: "h-10 px-3.5 text-base",
	xl: "h-11 px-4 text-base",
};

/**
 * A native <select>. Its options are data rather than child components, since a <select> can only
 * hold the <option>s it renders itself.
 */
export default function Select({
	options = [],
	groups = [],
	name,
	disabled = false,
	required = false,
	placeholder,
	size = "default",
}: SelectProps) {
	/** The chosen option's value: `""` selects the placeholder. */
	const value = defineModel<string>("value", { default: "" });
	return (
		<select
			name={name}
			disabled={disabled}
			required={required}
			class={[classes, sizeStyles[size]]}
			data-slot="select"
			data-size={size}
			v-model={value.value}
		>
			{placeholder ? (
				<option value="" disabled>
					{placeholder}
				</option>
			) : null}
			{options.map((option) => (
				<option key={option.value} value={option.value}>
					{option.label}
				</option>
			))}
			{groups.map((group) => (
				<optgroup key={group.label} label={group.label}>
					{group.options.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</optgroup>
			))}
		</select>
	);
}
