import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";

export interface SuggestionProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes (default: sm). */
	size?: ButtonSize;
	disabled?: boolean;
}

/** A prompt to try, as a pill button. Send or fill in its text with the button's click handler. */
export default function Suggestion({ variant = "outline", size = "sm", disabled = false }: SuggestionProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button
			type="button"
			class={["shrink-0", buttonClasses(variant, size, false, true)]}
			disabled={disabled}
			data-slot="suggestion"
			data-variant={variant}
			data-size={size}
			data-disabled={disabled ? "" : undefined}
		>
			{slots.default?.()}
		</button>
	);
}
