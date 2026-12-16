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
}

const classes = [
	"flex h-10 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-sm",
	"ring-offset-background",
	"placeholder:text-muted-foreground",
	"focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
	"aria-invalid:border-destructive aria-invalid:focus:ring-destructive",
	"disabled:cursor-not-allowed disabled:opacity-50",
	"[&>span]:line-clamp-1",
].join(" ");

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
}: SelectProps) {
	/** The chosen option's value: `""` selects the placeholder. */
	const value = defineModel<string>("value", { default: "" });
	return (
		<select name={name} disabled={disabled} required={required} class={classes} v-model={value.value}>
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
