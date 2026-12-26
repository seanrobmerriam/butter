import { defineSlots, type Element } from "@uxfront/unframework";

export type MessageFrom = "user" | "assistant" | "system";

export interface MessageProps {
	/** Who wrote it. The user's messages sit at the end side, in a bubble. */
	from?: MessageFrom;
	/** Who wrote it, in words, for screen readers. Defaults to "You", "Assistant" or "System". */
	label?: string;
}

const labels: Record<MessageFrom, string> = { user: "You", assistant: "Assistant", system: "System" };

/** One message in a conversation: a MessageContent, then MessageActions if it has any, with an Avatar in the `avatar` slot. */
export default function Message({ from = "assistant", label }: MessageProps) {
	const slots = defineSlots<{ default?(): Element; avatar?(): Element }>();
	return (
		<div
			role="article"
			aria-label={label ?? labels[from]}
			class={["flex w-full gap-3", from === "user" ? "flex-row-reverse" : null]}
			data-slot="message"
			data-from={from}
		>
			<div class="shrink-0 empty:hidden" data-slot="message-avatar">{slots.avatar?.()}</div>
			<div class={["flex min-w-0 flex-col gap-2", from === "user" ? "max-w-[80%] items-end" : "flex-1 items-start"]}>{slots.default?.()}</div>
		</div>
	);
}
