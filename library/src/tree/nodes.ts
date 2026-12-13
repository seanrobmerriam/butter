export interface TreeNodeData {
	/** Unique within the tree. */
	id: string;
	label: string;
	children?: TreeNodeData[];
	/** Renders a leaf as a link. */
	href?: string;
}

/** The visible rows of a tree, in order, as their elements. */
export function visibleRows(tree: Element | null): HTMLElement[] {
	if (!tree) return [];
	return Array.from(tree.querySelectorAll<HTMLElement>("[data-tree-row]")).filter(
		(row) => !row.closest("[data-tree-children].hidden"),
	);
}

/** The id a row carries. */
export function rowId(target: EventTarget | null): string | null {
	if (!(target instanceof Element)) return null;
	return target.closest<HTMLElement>("[data-tree-row]")?.dataset["id"] ?? null;
}

/** Whether a row has children. */
export function rowHasChildren(target: EventTarget | null): boolean {
	return target instanceof Element && target.closest("[data-tree-row]")?.hasAttribute("data-branch") === true;
}

/** The row of an item's parent. */
export function parentRow(target: EventTarget | null): HTMLElement | null {
	if (!(target instanceof Element)) return null;
	const item = target.closest("[data-tree-item]");
	return item?.parentElement?.closest("[data-tree-item]")?.querySelector<HTMLElement>(":scope > [data-tree-row]") ?? null;
}

/** The first child row of an item. */
export function firstChildRow(target: EventTarget | null): HTMLElement | null {
	if (!(target instanceof Element)) return null;
	const item = target.closest("[data-tree-item]");
	return item?.querySelector<HTMLElement>(":scope > [data-tree-children] [data-tree-row]") ?? null;
}

/** Moves focus to a visible row by offset from `from`, or to the first or last. */
export function focusRow(tree: Element | null, from: EventTarget | null, move: "next" | "previous" | "first" | "last"): void {
	const rows = visibleRows(tree);
	const index = rows.findIndex((row) => row === from);
	const target =
		move === "first" ? rows[0] : move === "last" ? rows[rows.length - 1] : rows[index + (move === "next" ? 1 : -1)];
	target?.focus();
}
