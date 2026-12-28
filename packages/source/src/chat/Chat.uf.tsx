import { defineSlots, onMounted, ref, useTemplateRef, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown02Icon } from "../icon/icons";
import { atEnd, scrollToEnd, stick } from "../lib/stick";

export interface ChatProps {
	/** The conversation's accessible name. */
	label?: string;
	/** A reply is arriving, so screen readers wait for the whole of it. */
	streaming?: boolean;
	/** The accessible name of the button that goes to the newest message. */
	scrollLabel?: string;
}

/**
 * A conversation: Messages that scroll, with room for a `header` above and a PromptInput in the
 * `footer` below. It follows new messages as they arrive, until the reader scrolls up; a button
 * then goes back to the newest. Give it, or the element around it, a height.
 */
export default function Chat({ label = "Conversation", streaming = false, scrollLabel = "Go to the newest message" }: ChatProps) {
	const slots = defineSlots<{ default?(): Element; header?(): Element; footer?(): Element }>();
	const viewport = useTemplateRef<HTMLDivElement>();
	const end = ref(true);
	onMounted(() => stick(viewport.value));

	function onScroll() {
		end.value = atEnd(viewport.value);
	}

	function toEnd() {
		viewport.value?.focus({ preventScroll: true });
		scrollToEnd(viewport.value);
	}

	return (
		<div class="flex h-full min-h-0 w-full flex-col bg-background text-foreground" data-slot="chat"
			data-at-end={end.value ? "true" : "false"}
			data-streaming={streaming ? "" : undefined}
		>
			<div class="shrink-0 border-b p-3 empty:hidden" data-slot="chat-header">{slots.header?.()}</div>
			<div class="relative min-h-0 flex-1">
				<div
					ref={viewport}
					role="log"
					aria-label={label}
					aria-busy={streaming ? "true" : undefined}
					tabindex="0"
					class="h-full overflow-y-auto outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50"
					data-slot="chat-viewport"
					onScroll={() => onScroll()}
				>
					<div class="flex flex-col gap-6 p-4" data-slot="chat-messages">{slots.default?.()}</div>
				</div>
				<div class="absolute bottom-3 left-1/2 -translate-x-1/2 in-[[data-slot=chat][data-at-end=true]]:hidden">
					<button
						type="button"
						class={["shadow-md", buttonClasses("outline", "sm", true, true)]}
						aria-label={scrollLabel}
						data-slot="chat-scroll-button"
						onClick={() => toEnd()}
					>
						<HugeIcon icon={ArrowDown02Icon} />
					</button>
				</div>
			</div>
			<div class="shrink-0 p-3 pt-0 empty:hidden" data-slot="chat-footer">{slots.footer?.()}</div>
		</div>
	);
}
