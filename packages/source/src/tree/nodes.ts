export interface TreeNodeData {
	/** Unique within the tree. */
	id: string;
	label: string;
	children?: TreeNodeData[];
	/** Renders a leaf as a link. */
	href?: string;
}

const ITEM = '[data-slot="tree-item"]';

/** The visible items of a tree, in order: those not inside a closed branch. */
export function visibleItems(tree: Element | null): HTMLElement[] {
	if (!tree) return [];
	return Array.from(tree.querySelectorAll<HTMLElement>(ITEM)).filter(
		(item) => !item.parentElement?.closest('[data-slot="tree-children"][data-state="closed"]'),
	);
}

/** The tree item an event started in. */
export function itemOf(target: EventTarget | null): HTMLElement | null {
	return target instanceof Element ? target.closest<HTMLElement>(ITEM) : null;
}

/** The id an item carries. */
export function itemId(target: EventTarget | null): string | null {
	return itemOf(target)?.dataset["id"] ?? null;
}

/** Whether an item has children. */
export function itemHasChildren(target: EventTarget | null): boolean {
	return itemOf(target)?.hasAttribute("data-branch") === true;
}

/** An item's parent item. */
export function parentItem(target: EventTarget | null): HTMLElement | null {
	return itemOf(target)?.parentElement?.closest<HTMLElement>(ITEM) ?? null;
}

/** An item's first child item. */
export function firstChildItem(target: EventTarget | null): HTMLElement | null {
	return itemOf(target)?.querySelector<HTMLElement>(`:scope > [data-slot="tree-children"] ${ITEM}`) ?? null;
}

/** Moves focus to a visible item by offset from `from`, or to the first or last. */
export function focusItem(tree: Element | null, from: EventTarget | null, move: "next" | "previous" | "first" | "last"): void {
	const items = visibleItems(tree);
	const index = items.findIndex((item) => item === itemOf(from));
	const target =
		move === "first" ? items[0] : move === "last" ? items[items.length - 1] : items[index + (move === "next" ? 1 : -1)];
	target?.focus();
}

/** Left and Right swapped in right-to-left text, so "in" and "out" follow the indent. */
export function treeKey(key: string, rtl: boolean): string {
	if (!rtl) return key;
	if (key === "ArrowLeft") return "ArrowRight";
	if (key === "ArrowRight") return "ArrowLeft";
	return key;
}

/**
 * What a key does to the focused item: move focus, open or close its branch, or activate it
 * (toggle a branch, follow a link). Shared by the Tree and its Astro script.
 */
export function treeAction(
	key: string,
	branch: boolean,
	open: boolean,
): "next" | "previous" | "first" | "last" | "open" | "close" | "child" | "parent" | "activate" | null {
	if (key === "ArrowDown") return "next";
	if (key === "ArrowUp") return "previous";
	if (key === "Home") return "first";
	if (key === "End") return "last";
	if (key === "ArrowRight") return branch ? (open ? "child" : "open") : null;
	if (key === "ArrowLeft") return branch && open ? "close" : "parent";
	if (key === "Enter" || key === " ") return "activate";
	return null;
}
