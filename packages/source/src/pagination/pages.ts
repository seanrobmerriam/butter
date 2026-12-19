export interface PageItem {
	key: string;
	/** The page number, or `null` for an ellipsis. */
	page: number | null;
}

/** The pages to show: the first, the last, and `siblings` either side of `current`, with ellipses between. */
export function pageItems(current: number, total: number, siblings: number): PageItem[] {
	const items: PageItem[] = [];
	let previous = 0;
	for (let page = 1; page <= total; page++) {
		const shown = page === 1 || page === total || Math.abs(page - current) <= siblings;
		if (!shown) continue;
		if (page - previous > 1) items.push({ key: `gap-${page}`, page: null });
		items.push({ key: `page-${page}`, page });
		previous = page;
	}
	return items;
}

/** A page's link, from a template whose `{page}` is replaced by its number. */
export function pageHref(template: string, page: number): string {
	return template.replaceAll("{page}", String(page));
}

/** The ellipsis takes a page link's square, so the row keeps its rhythm. */
export const ellipsisSizes = {
	xs: "size-7 [&_svg]:size-3",
	sm: "size-8 [&_svg]:size-3.5",
	default: "size-9 [&_svg]:size-4",
	lg: "size-10 [&_svg]:size-5",
	xl: "size-11 [&_svg]:size-6",
};
