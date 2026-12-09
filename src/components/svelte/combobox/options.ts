export interface ComboboxOption {
	value: string;
	label: string;
	description?: string;
	meta?: string;
	disabled?: boolean;
}

export interface ComboboxGroup {
	heading?: string;
	options: ComboboxOption[];
}

/** The option with this value, from any group. */
export function findOption(groups: ComboboxGroup[], value: string): ComboboxOption | undefined {
	for (const group of groups) {
		const option = group.options.find((candidate) => candidate.value === value);
		if (option) return option;
	}
	return undefined;
}
