import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { AiBrain01Icon, ArrowDown01Icon } from "../icon/icons";
import { busyTextClasses, chevronClasses, inlineTriggerClasses } from "../lib/agent-styles";
import { reasoningLabel } from "./duration";

export interface ReasoningProps {
	/** The model is still thinking. The text stays open until it's done, then closes. */
	streaming?: boolean;
	/** How many seconds it thought for, shown once it's done. */
	duration?: number;
	/** The button's text once it's done, in place of "Thought for 8 seconds". */
	label?: string;
	/** The button's text while it's thinking. */
	streamingLabel?: string;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

/**
 * The model's thinking, behind a button that says how long it took (`v-model:open`). It opens by
 * itself while `streaming` and closes after, until the reader opens or closes it.
 */
export default function Reasoning({
	streaming = false,
	duration,
	label,
	streamingLabel = "Thinking…",
	defaultOpen = false,
}: ReasoningProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	return (
		<div class="w-full" data-slot="reasoning" data-streaming={streaming ? "true" : undefined}>
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen || streaming}>
				<CollapsibleTrigger unstyled={true} class={inlineTriggerClasses}>
					<HugeIcon icon={AiBrain01Icon} class="size-4 shrink-0" />
					<span class={streaming ? busyTextClasses : undefined}>{streaming ? streamingLabel : reasoningLabel(label, duration)}</span>
					<HugeIcon icon={ArrowDown01Icon} class={chevronClasses} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div class="mt-2 border-s-2 ps-4 text-sm leading-relaxed text-muted-foreground" data-slot="reasoning-text" aria-busy={streaming ? "true" : undefined}>
						{slots.default?.()}
					</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
}
