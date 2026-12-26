import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon, BotIcon } from "../icon/icons";
import { chevronClasses, headerTriggerClasses, panelClasses } from "../lib/agent-styles";
import { statusClasses, statusIcon, statusText, type WorkStatus } from "../lib/status";

export interface SubagentProps {
	/** The agent's name or role. */
	name: string;
	/** The job it was given. */
	task?: string;
	status?: WorkStatus;
	/** The status in words. */
	statusLabel?: string;
	/** A short fact beside the status, such as the model or the time taken. */
	meta?: string;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

/**
 * An agent that another agent handed a job to. Opening it (`v-model:open`) shows its own work:
 * put Tools, Tasks, text or more Subagents inside.
 */
export default function Subagent({ name, task, status = "pending", statusLabel, meta, defaultOpen = false }: SubagentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	return (
		<div class={panelClasses} data-slot="subagent" data-status={status}>
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen}>
				<CollapsibleTrigger unstyled={true} class={headerTriggerClasses}>
					<span class="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground" aria-hidden="true">
						<HugeIcon icon={BotIcon} class="size-4" />
					</span>
					<span class="flex min-w-0 flex-1 flex-col">
						<span class="truncate font-medium">{name}</span>
						{task ? <span class="truncate text-xs text-muted-foreground">{task}</span> : null}
					</span>
					<span class="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
						{meta ? <span class="tabular-nums">{meta}</span> : null}
						<HugeIcon icon={statusIcon(status)} class={statusClasses(status)} />
						{statusText(status, statusLabel)}
					</span>
					<HugeIcon icon={ArrowDown01Icon} class={chevronClasses} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div class="flex flex-col gap-3 border-t p-3 text-sm">{slots.default?.()}</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
}
