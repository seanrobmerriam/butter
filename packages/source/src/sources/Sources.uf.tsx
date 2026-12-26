import { defineModel } from "@uxfront/unframework";
import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon, BookOpen01Icon } from "../icon/icons";
import { chevronClasses, inlineTriggerClasses } from "../lib/agent-styles";
import { hostOf, safeUrl } from "../lib/urls";

export interface SourceItem {
	title: string;
	/** Where it links to. Only `http`, `https`, `mailto` and relative URLs become links. */
	url: string;
}

export interface SourcesProps {
	/** The pages the answer drew on, in order. */
	sources: SourceItem[];
	/** The button's text, in place of "Used 3 sources". */
	label?: string;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

/** The pages an answer drew on, as a numbered list of links behind a button (`v-model:open`). */
export default function Sources({ sources, label, defaultOpen = false }: SourcesProps) {
	const open = defineModel<boolean>("open");
	return (
		<div class="w-full" data-slot="sources">
			<Collapsible v-model:open={open.value} defaultOpen={defaultOpen}>
				<CollapsibleTrigger unstyled={true} class={inlineTriggerClasses}>
					<HugeIcon icon={BookOpen01Icon} class="size-4 shrink-0" />
					<span>{label ?? `Used ${sources.length} ${sources.length === 1 ? "source" : "sources"}`}</span>
					<HugeIcon icon={ArrowDown01Icon} class={chevronClasses} />
				</CollapsibleTrigger>
				<CollapsibleContent>
					<ol class="flex flex-col gap-1 pt-2 text-sm" data-slot="sources-list">
						{sources.map((source, index) => (
							<li key={index} class="min-w-0">
								<a
									href={safeUrl(source.url)}
									target="_blank"
									rel="noopener noreferrer"
									class="flex min-w-0 items-baseline gap-2 rounded-md px-2 py-1 outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50"
									data-slot="source"
								>
									<span class="text-xs tabular-nums text-muted-foreground">{index + 1}</span>
									<span class="truncate font-medium">{source.title}</span>
									<span class="ms-auto shrink-0 text-xs text-muted-foreground">{hostOf(source.url)}</span>
								</a>
							</li>
						))}
					</ol>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
}
