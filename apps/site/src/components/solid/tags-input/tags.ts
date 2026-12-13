/** The tags with `raw` added, trimmed, unless it's empty, a duplicate (ignoring case) or past `max`. */
export function addTag(tags: string[], raw: string, max?: number): string[] {
	const tag = raw.trim();
	if (!tag || (max !== undefined && tags.length >= max)) return tags;
	if (tags.some((existing) => existing.toLowerCase() === tag.toLowerCase())) return tags;
	return [...tags, tag];
}
