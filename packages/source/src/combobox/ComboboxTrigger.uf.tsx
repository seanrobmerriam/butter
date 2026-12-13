import { defineEmits, defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon, Cancel01Icon } from "../icon/icons";

export interface ComboboxTriggerProps {
	/** The chosen option's label, or the placeholder. */
	label?: string;
	disabled?: boolean;
	/** Shows a clear button, which emits `clear`. */
	clearable?: boolean;
	/** Styles it as a control inside an InputGroup. */
	inputGroupControl?: boolean;
}

/**
 * The combobox's button, which its Popover toggles. The clear button renders as a sibling, since
 * nesting interactive elements inside a button is invalid.
 */
export default function ComboboxTrigger({ label = "Select an option", disabled = false, clearable = false, inputGroupControl = false }: ComboboxTriggerProps) {
	const slots = defineSlots<{ rightIcon?(): Element }>();
	const emit = defineEmits<{ clear: [] }>();
	return (
		<div class="relative w-full">
			<button
				type="button"
				class={[
					"flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm",
					"border-input focus:ring-ring",
					"ring-offset-background placeholder:text-muted-foreground",
					"focus:outline-none focus:ring-2 focus:ring-offset-2",
					"disabled:cursor-not-allowed disabled:opacity-50",
					inputGroupControl ? "rounded-none border-0 bg-transparent px-3 focus:ring-0 focus:ring-offset-0" : null,
				]}
				data-popover-trigger
				data-combobox-trigger
				data-slot={inputGroupControl ? "input-group-control" : undefined}
				aria-haspopup="listbox"
				disabled={disabled}
			>
				<span class="truncate text-left" data-combobox-value>
					{label}
				</span>
				{slots.rightIcon?.() ?? <HugeIcon icon={ArrowDown01Icon} size="sm" class="text-muted-foreground" />}
			</button>
			{clearable && !disabled ? (
				<span class="absolute right-8 top-1/2 flex -translate-y-1/2 items-center">
					<button
						type="button"
						class="inline-flex items-center justify-center rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
						data-combobox-clear
						aria-label="Clear selection"
						onClick={() => emit("clear")}
					>
						<HugeIcon icon={Cancel01Icon} size="sm" />
					</button>
				</span>
			) : null}
		</div>
	);
}
