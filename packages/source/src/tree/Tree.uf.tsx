import {
	computed,
	defineModel,
	defineSlots,
	provide,
	useTemplateRef,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import TreeBranch from "./TreeBranch.uf.tsx";
import { firstChildItem, focusItem, itemHasChildren, itemId, itemOf, parentItem, treeAction, treeKey, type TreeNodeData } from "./nodes";

export const TreeExpandedKey: InjectionKey<ComputedRef<string[]>> = Symbol("butterui.tree.expanded");
export const TreeSelectedKey: InjectionKey<ComputedRef<string | null>> = Symbol("butterui.tree.selected");

export interface TreeProps {
	nodes: TreeNodeData[];
	label?: string;
	/** The branches open at first, when `v-model:expanded` isn't bound. */
	defaultExpanded?: string[];
	/** Lets a click, Enter or Space pick an item without children (`v-model:selected`). */
	selectable?: boolean;
	/** The id of the item selected at first, when `v-model:selected` isn't bound. */
	defaultSelected?: string;
}

/**
 * A tree view of `nodes` (`v-model:expanded` holds the open branches' ids). Its items are data
 * rather than child components, since a tree item must be the tree's or group's own child.
 * Clicking a branch toggles it; Up and Down move between visible items, Right opens a branch or
 * enters it, Left closes it or goes to its parent (both follow right-to-left text), Home and End
 * go to the ends, and Enter or Space toggles a branch or follows a link. Customize an item's
 * content with the `node` slot.
 */
export default function Tree({ nodes, label = "Tree navigation", defaultExpanded = [], selectable = false, defaultSelected = "" }: TreeProps) {
	const slots = defineSlots<{ node?(props: { node: TreeNodeData; open: boolean }): Element }>();
	const expanded = defineModel<string[]>("expanded");
	/** The id of the selected item, with `selectable`. */
	const selected = defineModel<string>("selected");
	const root = useTemplateRef<HTMLDivElement>();
	const open = computed(() => expanded.value ?? defaultExpanded);

	// null: the tree isn't selectable, so its items carry no aria-selected.
	const current = computed((): string | null => (selectable ? (selected.value ?? defaultSelected) : null));

	provide(TreeExpandedKey, open);
	provide(TreeSelectedKey, current);

	function setOpen(id: string, value: boolean) {
		const ids = open.value;
		if (value && !ids.includes(id)) expanded.value = [...ids, id];
		else if (!value && ids.includes(id)) expanded.value = ids.filter((other) => other !== id);
	}

	function onClick(event: MouseEvent) {
		const id = itemId(event.target);
		if (id !== null && itemHasChildren(event.target)) setOpen(id, !open.value.includes(id));
		else if (id !== null && selectable) selected.value = id;
	}

	function onKeydown(event: KeyboardEvent) {
		const target = event.target;
		const id = itemId(target);
		const item = itemOf(target);
		if (id === null || item !== target) return;
		const isOpen = open.value.includes(id);
		const rtl = root.value ? getComputedStyle(root.value).direction === "rtl" : false;
		const action = treeAction(treeKey(event.key, rtl), itemHasChildren(target), isOpen);
		if (action === "next" || action === "previous" || action === "first" || action === "last") focusItem(root.value, target, action);
		else if (action === "open") setOpen(id, true);
		else if (action === "close") setOpen(id, false);
		else if (action === "child") firstChildItem(target)?.focus();
		else if (action === "parent") parentItem(target)?.focus();
		else if (action === "activate") item.querySelector<HTMLElement>(':scope > [data-slot="tree-row"]')?.click();
	}

	return (
		<div
			ref={root}
			role="presentation"
			data-slot="tree"
			data-expanded={JSON.stringify(open.value)}
			data-selected={current.value ?? undefined}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => {
				if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End", "Enter", " "].includes(event.key)) event.preventDefault();
				onKeydown(event);
			}}
		>
			<TreeBranch nodes={nodes} level={1} label={label}>
				{{ node: slots.node }}
			</TreeBranch>
		</div>
	);
}
