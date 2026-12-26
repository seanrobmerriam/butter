import { defineSlots, type Element } from "@uxfront/unframework";
import "./KbdGroup.css";

export interface KbdGroupProps {
	/** Text shown between the keys, such as "+". */
	separator?: string;
}

export default function KbdGroup({ separator }: KbdGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	// An outer <kbd> marks the keys as one combination. The separator is drawn by KbdGroup.css
	// before each key after the first, from the --kbd-separator custom property.
	return (
		<kbd
			class="inline-flex items-center gap-1 font-sans"
			data-slot="kbd-group"
			data-kbd-separator={separator ? "" : undefined}
			style={{ "--kbd-separator": separator ? JSON.stringify(separator) : undefined }}
		>
			{slots.default?.()}
		</kbd>
	);
}
