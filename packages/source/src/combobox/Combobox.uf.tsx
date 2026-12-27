import { computed, defineModel, ref } from "@uxfront/unframework";
import CommandInput from "../command/CommandInput.uf.tsx";
import Command from "../command/Command.uf.tsx";
import CommandEmpty from "../command/CommandEmpty.uf.tsx";
import CommandGroup from "../command/CommandGroup.uf.tsx";
import CommandList from "../command/CommandList.uf.tsx";
import CommandSeparator from "../command/CommandSeparator.uf.tsx";
import type { FloatingSide } from "../lib/floating";
import Popover from "../popover/Popover.uf.tsx";
import PopoverContent from "../popover/PopoverContent.uf.tsx";
import ComboboxItem from "./ComboboxItem.uf.tsx";
import ComboboxTrigger, { type ComboboxSize } from "./ComboboxTrigger.uf.tsx";
import { findOption, type ComboboxGroup } from "./options";

export interface ComboboxProps {
	/** The options, in groups; one group without a heading for a flat list. */
	groups: ComboboxGroup[];
	/** The value chosen at first, when `v-model:value` isn't bound. */
	defaultValue?: string;
	name?: string;
	/** The trigger button's id, so a FieldLabel's `for` can name it. */
	id?: string;
	/** Shown, muted, while no option is chosen. */
	placeholder?: string;
	searchPlaceholder?: string;
	emptyMessage?: string;
	disabled?: boolean;
	/** Shows a button that clears the choice. */
	clearable?: boolean;
	/** The clear button's accessible name. */
	clearLabel?: string;
	/** Height, padding and text size, matching Input's. */
	size?: ComboboxSize;
	inputGroupControl?: boolean;
	/** The side of the button the list opens on. */
	side?: FloatingSide;
}

/**
 * A searchable select (`v-model:value`): a button that opens a filterable list of options in a
 * popover. Typing filters (by value and label), Up and Down move, Enter or a click picks, and
 * Escape closes.
 */
export default function Combobox({
	groups,
	defaultValue = "",
	name,
	id,
	placeholder = "Select an option",
	searchPlaceholder = "Search...",
	emptyMessage = "No results found.",
	disabled = false,
	clearable = false,
	clearLabel = "Clear selection",
	size = "default",
	inputGroupControl = false,
	side = "bottom",
}: ComboboxProps) {
	const value = defineModel<string>("value");
	const open = ref<boolean | undefined>(false);
	const current = computed(() => value.value ?? defaultValue);
	const selected = computed(() => findOption(groups, current.value));

	function choose(next: string) {
		value.value = next;
		open.value = false;
	}

	return (
		<div
			class="w-full"
			data-combobox
			data-slot="combobox"
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			data-combobox-value={current.value}
			data-placeholder={placeholder}
		>
			<Popover v-model:open={open.value} class="w-full">
				<ComboboxTrigger
					label={selected.value?.label ?? placeholder}
					empty={selected.value === undefined}
					open={open.value === true}
					id={id}
					disabled={disabled}
					clearable={clearable}
					clearLabel={clearLabel}
					size={size}
					inputGroupControl={inputGroupControl}
					onClear={() => choose("")}
				/>
				<PopoverContent align="start" side={side} class="w-full min-w-[220px] p-0">
					<Command class="rounded-md border-0 shadow-none" onSelect={(next) => choose(next)}>
						<CommandInput placeholder={searchPlaceholder} />
						<CommandList>
							<CommandEmpty>{emptyMessage}</CommandEmpty>
							{groups.map((group, groupIndex) => (
								<div key={group.heading ?? groupIndex} class="contents">
									<CommandGroup heading={group.heading}>
										{group.options.map((option) => (
											<ComboboxItem
												key={option.value}
												value={option.value}
												label={option.label}
												description={option.description}
												meta={option.meta}
												disabled={option.disabled}
												checked={option.value === current.value}
											/>
										))}
									</CommandGroup>
									{groupIndex < groups.length - 1 ? <CommandSeparator /> : null}
								</div>
							))}
						</CommandList>
					</Command>
				</PopoverContent>
			</Popover>
			{name ? <input type="hidden" name={name} value={current.value} data-combobox-input /> : null}
		</div>
	);
}
