import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon } from "../icon/icons";
import { chevronClasses } from "../lib/agent-styles";

export interface QueueSectionProps {
	/** The section's heading, such as "Up next". */
	label: string;
	/** How many items it holds, shown after the label. */
	count?: number;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

/** A group of QueueItems under a heading that opens and closes them (`v-model:open`). */
export default function QueueSection({ label, count, defaultOpen = true }: QueueSectionProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	return (
		<div class="w-full" data-slot="queue-section">
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen}>
				<CollapsibleTrigger
					unstyled={true}
					class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
				>
					<span class="truncate">{label}</span>
					{count !== undefined ? <span class="text-xs tabular-nums">{count}</span> : null}
					<HugeIcon icon={ArrowDown01Icon} class={["ms-auto", chevronClasses]} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div role="list" aria-label={label} class="flex flex-col">
						{slots.default?.()}
					</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
}
