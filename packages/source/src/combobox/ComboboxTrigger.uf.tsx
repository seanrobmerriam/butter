import { defineEmits, defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon, Cancel01Icon } from "../icon/icons";

export type ComboboxSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface ComboboxTriggerProps {
	/** The chosen option's label, or the placeholder. */
	label?: string;
	/** No option is chosen: the label shows muted, and the clear button hides. */
	empty?: boolean;
	/** Whether its popover is open, for `aria-expanded`. */
	open?: boolean;
	/** The button's id, so a FieldLabel's `for` can name it. */
	id?: string;
	disabled?: boolean;
	/** Shows a clear button, which emits `clear`. */
	clearable?: boolean;
	/** The clear button's accessible name. */
	clearLabel?: string;
	/** Height, padding and text size, matching Input's. */
	size?: ComboboxSize;
	/** Styles it as a control inside an InputGroup. */
	inputGroupControl?: boolean;
}

const base = [
	"group/combobox-trigger flex w-full items-center justify-between gap-2 rounded-md border border-input bg-background text-start",
	"transition-[color,border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
	"focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 focus-visible:outline-none",
	"aria-invalid:border-destructive-foreground focus-visible:aria-invalid:ring-destructive-foreground/20",
	"disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
].join(" ");

const inputGroupStyles = "rounded-none border-0 bg-transparent focus-visible:ring-0";

// Heights match Input's and Select's.
const sizeStyles: Record<ComboboxSize, string> = {
	xs: "h-7 px-2 text-xs",
	sm: "h-8 px-2.5 text-sm",
	default: "h-9 px-3 text-sm",
	lg: "h-10 px-3.5 text-base",
	xl: "h-11 px-4 text-base",
};

/**
 * The combobox's button, which its Popover toggles. The clear button renders as a sibling, since
 * nesting interactive elements inside a button is invalid.
 */
export default function ComboboxTrigger({
	label = "Select an option",
	empty = false,
	open = false,
	id,
	disabled = false,
	clearable = false,
	clearLabel = "Clear selection",
	size = "default",
	inputGroupControl = false,
}: ComboboxTriggerProps) {
	const slots = defineSlots<{ rightIcon?(): Element }>();
	const emit = defineEmits<{ clear: [] }>();
	return (
		<div
			class="relative w-full"
			data-slot="combobox-trigger-wrapper"
			data-size={size}
			data-disabled={disabled ? "" : undefined}
		>
			<button
				type="button"
				id={id}
				class={[base, sizeStyles[size], clearable ? "pe-14" : null, inputGroupControl ? inputGroupStyles : null]}
				data-popover-trigger
				data-combobox-trigger
				data-field-control
				data-slot={inputGroupControl ? "input-group-control" : "combobox-trigger"}
				data-empty={empty ? "true" : "false"}
				data-state={open ? "open" : "closed"}
				aria-haspopup="dialog"
				aria-expanded={open ? "true" : "false"}
				disabled={disabled}
			>
				<span class="truncate group-data-[empty=true]/combobox-trigger:text-muted-foreground" data-combobox-value>
					{label}
				</span>
				{slots.rightIcon?.() ?? (
					<HugeIcon
						icon={ArrowDown01Icon}
						size="sm"
						class="shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]/combobox-trigger:rotate-180 motion-reduce:transition-none"
					/>
				)}
			</button>
			{clearable && !disabled ? (
				<span class={["absolute end-8 top-1/2 flex -translate-y-1/2 items-center", empty ? "hidden" : null]} data-combobox-clear-wrapper>
					<button
						type="button"
						class="inline-flex items-center justify-center rounded-sm p-1 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
						data-combobox-clear
						data-slot="combobox-clear"
						aria-label={clearLabel}
						onClick={() => emit("clear")}
					>
						<HugeIcon icon={Cancel01Icon} size="sm" />
					</button>
				</span>
			) : null}
		</div>
	);
}
