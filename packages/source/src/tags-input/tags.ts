/** The tags with `raw` added, trimmed, unless it's empty, a duplicate (ignoring case) or past `max`. */
export function addTag(tags: string[], raw: string, max?: number): string[] {
	const tag = raw.trim();
	if (!tag || (max !== undefined && tags.length >= max)) return tags;
	if (tags.some((existing) => existing.toLowerCase() === tag.toLowerCase())) return tags;
	return [...tags, tag];
}

/** The tags with each comma-separated part of `raw` added, as `addTag` adds one (so a pasted list splits). */
export function addTags(tags: string[], raw: string, max?: number): string[] {
	return raw.split(",").reduce((list, part) => addTag(list, part, max), tags);
}

export type TagsInputSize = "xs" | "sm" | "default" | "lg" | "xl";

export const tagClasses =
	"inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 font-medium text-secondary-foreground";

export const removeClasses =
	"inline-flex cursor-pointer items-center justify-center rounded-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3";

/** Heights and text sizes match Input's; the tags' text is a step smaller. */
export const rootSizes: Record<TagsInputSize, string> = {
	xs: "min-h-7 gap-1 px-1.5 py-1 text-xs [&_[data-slot=tags-input-tag]]:text-[10px]",
	sm: "min-h-8 gap-1 px-1.5 py-1 text-sm [&_[data-slot=tags-input-tag]]:text-xs",
	default: "min-h-9 gap-1.5 px-2 py-1.5 text-sm [&_[data-slot=tags-input-tag]]:text-xs",
	lg: "min-h-10 gap-1.5 px-2.5 py-1.5 text-base [&_[data-slot=tags-input-tag]]:text-sm",
	xl: "min-h-11 gap-2 px-3 py-2 text-base [&_[data-slot=tags-input-tag]]:text-sm",
};
