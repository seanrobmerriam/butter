import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon } from "../icon/icons";
import { chevronClasses, inlineTriggerClasses } from "../lib/agent-styles";
import { statusClasses, statusIcon, statusText, type WorkStatus } from "../lib/status";

export interface TaskProps {
	/** What the agent is doing. */
	title: string;
	status?: WorkStatus;
	/** The status in words, for screen readers. */
	statusLabel?: string;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

/** One job an agent works through, with its progress as TaskItems below the title (`v-model:open`). */
export default function Task({ title, status = "pending", statusLabel, defaultOpen = true }: TaskProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	return (
		<div class="w-full" data-slot="task" data-status={status}>
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen}>
				<CollapsibleTrigger unstyled={true} class={inlineTriggerClasses}>
					<HugeIcon icon={statusIcon(status)} class={statusClasses(status)} />
					<span class="truncate font-medium text-foreground">{title}</span>
					<span class="sr-only">{statusText(status, statusLabel)}</span>
					<HugeIcon icon={ArrowDown01Icon} class={chevronClasses} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div role="list" aria-label={title} class="ms-2 mt-1 flex flex-col gap-2 border-s ps-5 text-sm text-muted-foreground">
						{slots.default?.()}
					</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
}
