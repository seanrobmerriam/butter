import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";

export interface MessageActionProps {
	/** What the button does: its accessible name and tooltip. */
	label: string;
	/** Makes it a toggle, such as for a rating, and says whether it's on. */
	pressed?: boolean;
	disabled?: boolean;
}

/** An icon button in MessageActions, such as Retry or Good response. */
export default function MessageAction({ label, pressed, disabled = false }: MessageActionProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button
			type="button"
			class={["aria-pressed:bg-accent aria-pressed:text-accent-foreground", buttonClasses("ghost", "xs", true)]}
			aria-label={label}
			title={label}
			aria-pressed={pressed === undefined ? undefined : pressed ? "true" : "false"}
			disabled={disabled}
			data-slot="message-action"
			data-state={pressed === undefined ? undefined : pressed ? "on" : "off"}
			data-disabled={disabled ? "" : undefined}
		>
			{slots.default?.()}
		</button>
	);
}
