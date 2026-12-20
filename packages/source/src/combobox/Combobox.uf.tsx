import { computed, defineModel, ref } from "@uxfront/unframework";
import Command from "../command/Command.uf.tsx";
import CommandEmpty from "../command/CommandEmpty.uf.tsx";
import CommandGroup from "../command/CommandGroup.uf.tsx";
import CommandList from "../command/CommandList.uf.tsx";
import CommandSeparator from "../command/CommandSeparator.uf.tsx";
import Popover from "../popover/Popover.uf.tsx";
import PopoverContent from "../popover/PopoverContent.uf.tsx";
import ComboboxItem from "./ComboboxItem.uf.tsx";
import ComboboxTrigger from "./ComboboxTrigger.uf.tsx";
import { findOption, type ComboboxGroup } from "./options";

export interface ComboboxProps {
	/** The options, in groups; one group without a heading for a flat list. */
	groups: ComboboxGroup[];
	/** The value chosen at first, when `v-model:value` isn't bound. */
	defaultValue?: string;
	name?: string;
	placeholder?: string;
	searchPlaceholder?: string;
	emptyMessage?: string;
	disabled?: boolean;
	clearable?: boolean;
	inputGroupControl?: boolean;
}

/**
 * A searchable select (`v-model:value`): a button that opens a filterable list of options in a
 * popover. Typing filters, Up/Down/Enter pick, Escape closes.
 */
export default function Combobox({
	groups,
	defaultValue = "",
	name,
	placeholder = "Select an option",
	searchPlaceholder = "Search...",
	emptyMessage = "No results found.",
	disabled = false,
	clearable = false,
	inputGroupControl = false,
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
		<div class="w-full" data-combobox data-combobox-value={current.value}>
			<Popover v-model:open={open.value} class="w-full">
				<ComboboxTrigger
					label={selected.value?.label ?? placeholder}
					disabled={disabled}
					clearable={clearable && selected.value !== undefined}
					inputGroupControl={inputGroupControl}
					onClear={() => choose("")}
				/>
				<PopoverContent align="start" side="bottom" class="w-full min-w-[220px] p-0">
					<Command class="rounded-md border-0 shadow-none" onSelect={(next) => choose(next)}>
						<div class="border-b px-3 py-2">
							<input
								type="text"
								data-command-input
								role="combobox"
								aria-expanded="true"
								aria-autocomplete="list"
								aria-haspopup="listbox"
								autocomplete="off"
								autocorrect="off"
								spellcheck="false"
								class="flex h-9 w-full border-0 bg-transparent px-0 text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
								placeholder={searchPlaceholder}
							/>
						</div>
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
