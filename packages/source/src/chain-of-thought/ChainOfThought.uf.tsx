import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { AiBrain01Icon, ArrowDown01Icon } from "../icon/icons";
import { busyTextClasses, chevronClasses, inlineTriggerClasses } from "../lib/agent-styles";

export interface ChainOfThoughtProps {
	/** The text of the button that shows the steps. */
	label?: string;
	/** The model is still working: the label pulses. */
	streaming?: boolean;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

/** The steps a model took to reach its answer, as ChainOfThoughtSteps behind a button (`v-model:open`). */
export default function ChainOfThought({ label = "Chain of thought", streaming = false, defaultOpen = false }: ChainOfThoughtProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	return (
		<div class="w-full" data-slot="chain-of-thought" data-streaming={streaming ? "" : undefined}>
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen}>
				<CollapsibleTrigger unstyled={true} class={inlineTriggerClasses}>
					<HugeIcon icon={AiBrain01Icon} class="size-4 shrink-0" />
					<span class={streaming ? busyTextClasses : undefined}>{label}</span>
					<HugeIcon icon={ArrowDown01Icon} class={chevronClasses} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div
						role="list"
						aria-label={label}
						class="pt-3 [&>:last-child_[data-slot=chain-of-thought-line]]:hidden [&>[data-slot=chain-of-thought-step]:last-child]:pb-0"
					>
						{slots.default?.()}
					</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
}
