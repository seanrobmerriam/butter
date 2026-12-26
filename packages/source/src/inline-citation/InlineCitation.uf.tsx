import { defineSlots, type Element } from "@uxfront/unframework";
import HoverCard from "../hover-card/HoverCard.uf.tsx";
import HoverCardContent from "../hover-card/HoverCardContent.uf.tsx";
import HoverCardTrigger from "../hover-card/HoverCardTrigger.uf.tsx";
import type { FloatingAlign, FloatingSide } from "../lib/floating";
import { hostOf, safeUrl } from "../lib/urls";

export interface CitationSource {
	title: string;
	/** Where it links to. Only `http`, `https`, `mailto` and relative URLs become links. */
	url: string;
	/** What the page says, in a sentence. */
	description?: string;
	/** The words the claim rests on. */
	quote?: string;
}

export interface InlineCitationProps {
	/** The pages that back the text. */
	sources: CitationSource[];
	/** The badge's text, in place of the first source's site. */
	label?: string;
	/** The side of the badge the card opens on. */
	side?: FloatingSide;
	align?: FloatingAlign;
}

/**
 * Text with a badge that names its source. Hovering or focusing the badge opens a card with each
 * source's title, link and quote. Every part is an inline element, so it fits in a paragraph.
 */
export default function InlineCitation({ sources, label, side = "bottom", align = "center" }: InlineCitationProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span data-slot="inline-citation">
			<span data-slot="inline-citation-text">{slots.default?.()}</span>
			{sources.length > 0 ? (
				<HoverCard inline={true}>
					<HoverCardTrigger>
						<button
							type="button"
							class="ms-1 inline-flex cursor-pointer items-center rounded-full bg-secondary px-2 align-middle text-xs leading-5 text-secondary-foreground outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
							data-slot="inline-citation-badge"
						>
							{label ?? hostOf(sources[0]?.url ?? "")}
							{sources.length > 1 ? ` +${sources.length - 1}` : ""}
						</button>
					</HoverCardTrigger>
					<HoverCardContent inline={true} side={side} align={align}>
						<span class="flex max-h-72 flex-col gap-3 overflow-y-auto text-start text-sm font-normal">
							{sources.map((source, index) => (
								<span key={index} class="flex flex-col gap-1" data-slot="inline-citation-source">
									<a
										href={safeUrl(source.url)}
										target="_blank"
										rel="noopener noreferrer"
										class="rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50"
									>
										{source.title}
									</a>
									<span class="truncate text-xs text-muted-foreground">{hostOf(source.url)}</span>
									{source.description ? <span class="text-xs">{source.description}</span> : null}
									{source.quote ? <q class="border-s-2 ps-2 text-xs text-muted-foreground italic">{source.quote}</q> : null}
								</span>
							))}
						</span>
					</HoverCardContent>
				</HoverCard>
			) : null}
		</span>
	);
}
