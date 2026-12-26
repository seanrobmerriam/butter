import type { ComboboxGroup } from "../combobox/options";

export interface ModelOption {
	/** The id the choice reports, such as the one your API takes. */
	value: string;
	/** The model's name. */
	label: string;
	/** Who makes it. Models from one provider are listed together under its name. */
	provider?: string;
	/** What it's good at, in a few words. */
	description?: string;
	/** A short fact at the end of the row, such as the context window. */
	meta?: string;
	disabled?: boolean;
}

/** The models as Combobox groups, one per provider, in the order each provider first appears. */
export function modelGroups(models: ModelOption[]): ComboboxGroup[] {
	const groups: ComboboxGroup[] = [];
	for (const { provider, ...option } of models) {
		const group = groups.find((candidate) => candidate.heading === provider);
		if (group) group.options.push(option);
		else groups.push({ heading: provider, options: [option] });
	}
	return groups;
}
