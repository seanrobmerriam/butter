import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon } from "../icon/icons";
import { busyTextClasses, chevronClasses, panelClasses } from "../lib/agent-styles";

export interface PlanProps {
	title: string;
	/** A sentence on what the plan does. */
	description?: string;
	/** The plan is still being written: its title pulses. */
	streaming?: boolean;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

/**
 * What an agent means to do, before it does it: PlanSteps under a title that opens and closes
 * them (`v-model:open`), with buttons to approve or change it in the `actions` slot.
 */
export default function Plan({ title, description, streaming = false, defaultOpen = true }: PlanProps) {
	const slots = defineSlots<{ default?(): Element; actions?(): Element }>();
	const open = defineModel<boolean>("open");
	return (
		<div class={panelClasses} data-slot="plan" data-streaming={streaming ? "" : undefined} aria-busy={streaming ? "true" : undefined}>
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen}>
				<CollapsibleTrigger unstyled={true} class="flex w-full items-start gap-3 rounded-lg p-4">
					<span class="flex min-w-0 flex-1 flex-col gap-1">
						<span class={["font-semibold leading-snug", streaming ? busyTextClasses : null]}>{title}</span>
						{description ? <span class="text-sm text-muted-foreground">{description}</span> : null}
					</span>
					<HugeIcon icon={ArrowDown01Icon} class={["mt-0.5", chevronClasses]} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div role="list" aria-label={title} class="flex flex-col gap-3 px-4 pb-4 text-sm">
						{slots.default?.()}
					</div>
				</CollapsibleContent>
			</Collapsible>
			<div class="flex flex-wrap items-center justify-end gap-2 border-t p-3 empty:hidden" data-slot="plan-actions">
				{slots.actions?.()}
			</div>
		</div>
	);
}
