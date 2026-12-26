import { computed, defineModel } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import CopyButton from "../copy-button/CopyButton.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon, Bug01Icon } from "../icon/icons";
import { chevronClasses, panelClasses } from "../lib/agent-styles";
import { frameLink, frameLocation, parseTrace } from "./frames";

export interface StackTraceProps {
	/** The error's `stack`, as Chrome, Node, Firefox or Safari writes it. */
	trace: string;
	/** Links the app's own files, with `{file}`, `{line}` and `{column}` filled in: `vscode://file/{file}:{line}:{column}`. */
	fileUrl?: string;
	/** Leaves out frames from `node_modules` and the runtime, instead of dimming them. */
	hideExternal?: boolean;
	/** The copy button's accessible name. */
	copyLabel?: string;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

/** A JavaScript error, with its call stack behind the message (`v-model:open`). Frames outside the app's own code are dimmed. */
export default function StackTrace({
	trace,
	fileUrl,
	hideExternal = false,
	copyLabel = "Copy stack trace",
	defaultOpen = false,
}: StackTraceProps) {
	const open = defineModel<boolean>("open");
	const parsed = computed(() => parseTrace(trace));
	return (
		<div class={["relative overflow-hidden", panelClasses]} data-slot="stack-trace">
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen}>
				<CollapsibleTrigger unstyled={true} class="flex w-full items-start gap-2 rounded-lg py-3 ps-3 pe-12 text-sm">
					<HugeIcon icon={Bug01Icon} class="mt-0.5 size-4 shrink-0 text-destructive-foreground" />
					<span class="min-w-0 flex-1 font-mono text-xs leading-5 whitespace-pre-wrap [overflow-wrap:anywhere]">
						<span class="font-semibold text-destructive-foreground">{parsed.value.type}</span>
						{parsed.value.message ? <span>{`: ${parsed.value.message}`}</span> : null}
					</span>
					<HugeIcon icon={ArrowDown01Icon} class={["mt-0.5", chevronClasses]} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<ol class="flex flex-col gap-1 border-t p-3 font-mono text-xs" data-slot="stack-trace-frames">
						{parsed.value.frames
							.filter((frame) => !hideExternal || !frame.external)
							.map((frame, index) => (
								<li
									key={index}
									class={["leading-5 [overflow-wrap:anywhere]", frame.external ? "text-muted-foreground opacity-70" : null]}
									data-external={frame.external ? "true" : undefined}
								>
									<span class="text-muted-foreground">at </span>
									{frame.name ? <span class="font-medium">{`${frame.name} `}</span> : null}
									{frameLink(fileUrl, frame) ? (
										<a
											href={frameLink(fileUrl, frame)}
											class="rounded-sm text-info-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
										>
											{frameLocation(frame)}
										</a>
									) : (
										<span class="text-muted-foreground">{frameLocation(frame)}</span>
									)}
								</li>
							))}
					</ol>
				</CollapsibleContent>
			</Collapsible>
			<div class="absolute end-2 top-2">
				<CopyButton text={trace} label={copyLabel} />
			</div>
		</div>
	);
}
