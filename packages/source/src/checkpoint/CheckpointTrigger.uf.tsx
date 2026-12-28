import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowTurnBackwardIcon } from "../icon/icons";

export interface CheckpointTriggerProps {
	/** Button's variants (default: ghost). */
	variant?: ButtonVariant;
	/** Button's sizes (default: xs). */
	size?: ButtonSize;
	disabled?: boolean;
}

/** The button that goes back to its Checkpoint. Restore the conversation in its click handler. */
export default function CheckpointTrigger({ variant = "ghost", size = "xs", disabled = false }: CheckpointTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button
			type="button"
			class={buttonClasses(variant, size)}
			disabled={disabled}
			data-slot="checkpoint-trigger"
			data-variant={variant}
			data-size={size}
			data-disabled={disabled ? "" : undefined}
		>
			<HugeIcon icon={ArrowTurnBackwardIcon} />
			{slots.default?.() ?? "Restore"}
		</button>
	);
}
