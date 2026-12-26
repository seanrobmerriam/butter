import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon, Wrench01Icon } from "../icon/icons";
import { chevronClasses, headerTriggerClasses, panelClasses } from "../lib/agent-styles";
import { statusClasses, statusIcon, statusText, type WorkStatus } from "../lib/status";
import { formatValue } from "./format";

export interface ToolProps {
	/** The tool's name, such as `search_docs`. */
	name: string;
	status?: WorkStatus;
	/** The status in words. */
	statusLabel?: string;
	/** What the tool was called with: text, or JSON, which is laid out to read. */
	input?: string;
	/** What the tool returned: text, or JSON, which is laid out to read. */
	output?: string;
	/** Why the call failed. */
	error?: string;
	inputLabel?: string;
	outputLabel?: string;
	errorLabel?: string;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

const headingClasses = "text-xs font-medium text-muted-foreground";
const codeClasses = "max-h-64 overflow-auto rounded-md bg-muted p-3 font-mono text-xs whitespace-pre-wrap [overflow-wrap:anywhere]";

/**
 * A call an agent made to a tool: its name and status, which open to show what went in and what
 * came out (`v-model:open`). Its content shows below those, for a result with its own layout or a
 * Confirmation.
 */
export default function Tool({
	name,
	status = "pending",
	statusLabel,
	input,
	output,
	error,
	inputLabel = "Input",
	outputLabel = "Output",
	errorLabel = "Error",
	defaultOpen = false,
}: ToolProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	return (
		<div class={panelClasses} data-slot="tool" data-status={status}>
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen}>
				<CollapsibleTrigger unstyled={true} class={headerTriggerClasses}>
					<HugeIcon icon={Wrench01Icon} class="size-4 shrink-0 text-muted-foreground" />
					<span class="truncate font-mono font-medium">{name}</span>
					<span class="ms-auto inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
						<HugeIcon icon={statusIcon(status)} class={statusClasses(status)} />
						{statusText(status, statusLabel)}
					</span>
					<HugeIcon icon={ArrowDown01Icon} class={chevronClasses} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div class="flex flex-col gap-3 border-t p-3">
						{input !== undefined ? (
							<div class="flex flex-col gap-1.5" data-slot="tool-input">
								<div class={headingClasses}>{inputLabel}</div>
								<pre class={codeClasses}>{formatValue(input)}</pre>
							</div>
						) : null}
						{output !== undefined ? (
							<div class="flex flex-col gap-1.5" data-slot="tool-output">
								<div class={headingClasses}>{outputLabel}</div>
								<pre class={codeClasses}>{formatValue(output)}</pre>
							</div>
						) : null}
						{error ? (
							<div class="flex flex-col gap-1.5" data-slot="tool-error">
								<div class={headingClasses}>{errorLabel}</div>
								<p class="rounded-md bg-destructive/10 p-3 text-xs text-destructive-foreground [overflow-wrap:anywhere]">{error}</p>
							</div>
						) : null}
						<div class="empty:hidden">{slots.default?.()}</div>
					</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
}
