import { defineModel } from "@uxfront/unframework";
import Combobox from "../combobox/Combobox.uf.tsx";
import type { ComboboxSize } from "../combobox/ComboboxTrigger.uf.tsx";
import type { FloatingSide } from "../lib/floating";
import { modelGroups, type ModelOption } from "./models";

export interface ModelSelectorProps {
	/** The models to choose from. */
	models: ModelOption[];
	/** The model chosen at first, when `v-model:value` isn't bound. */
	defaultValue?: string;
	/** Shown while no model is chosen. */
	placeholder?: string;
	searchPlaceholder?: string;
	emptyMessage?: string;
	name?: string;
	/** The button's id, so a label's `for` can name it. */
	id?: string;
	disabled?: boolean;
	size?: ComboboxSize;
	/** The side of the button the list opens on. Use `top` in a prompt at the bottom of the page. */
	side?: FloatingSide;
}

/** Picks the model to use (`v-model:value`) from a searchable list, grouped by provider. */
export default function ModelSelector({
	models,
	defaultValue = "",
	placeholder = "Choose a model",
	searchPlaceholder = "Search models...",
	emptyMessage = "No models found.",
	name,
	id,
	disabled = false,
	size = "sm",
	side = "bottom",
}: ModelSelectorProps) {
	const value = defineModel<string>("value");
	return (
		<div class="w-52 max-w-full" data-slot="model-selector" data-size={size} data-disabled={disabled ? "" : undefined}>
			<Combobox
				groups={modelGroups(models)}
				v-model:value={value.value}
				defaultValue={defaultValue}
				placeholder={placeholder}
				searchPlaceholder={searchPlaceholder}
				emptyMessage={emptyMessage}
				name={name}
				id={id}
				disabled={disabled}
				size={size}
				side={side}
			/>
		</div>
	);
}
