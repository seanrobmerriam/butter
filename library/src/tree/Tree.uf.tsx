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
import { firstChildRow, focusRow, parentRow, rowHasChildren, rowId, type TreeNodeData } from "./nodes";

export const TreeExpandedKey: InjectionKey<ComputedRef<string[]>> = Symbol("astroaccess.tree.expanded");

export interface TreeProps {
	nodes: TreeNodeData[];
	label?: string;
	/** The branches open at first, when `v-model:expanded` isn't bound. */
	defaultExpanded?: string[];
}

/**
 * A tree view of `nodes` (`v-model:expanded` holds the open branches' ids). Its items are data
 * rather than child components, since a tree item must be the tree's or group's own child.
 * Clicking a branch toggles it; Up and Down move between visible rows, Right opens a branch or
 * enters it, Left closes it or goes to its parent, Home and End go to the ends. Customize a
 * row's content with the `node` slot.
 */
export default function Tree({ nodes, label = "Tree navigation", defaultExpanded = [] }: TreeProps) {
	const slots = defineSlots<{ node?(props: { node: TreeNodeData; open: boolean }): Element }>();
	const expanded = defineModel<string[]>("expanded");
	const root = useTemplateRef<HTMLDivElement>();
	const open = computed(() => expanded.value ?? defaultExpanded);

	provide(TreeExpandedKey, open);

	function setOpen(id: string, value: boolean) {
		const current = open.value;
		if (value && !current.includes(id)) expanded.value = [...current, id];
		else if (!value && current.includes(id)) expanded.value = current.filter((other) => other !== id);
	}

	function onClick(event: MouseEvent) {
		const id = rowId(event.target);
		if (id !== null && rowHasChildren(event.target)) setOpen(id, !open.value.includes(id));
	}

	function onKeydown(event: KeyboardEvent) {
		const target = event.target;
		const id = rowId(target);
		if (id === null) return;
		const isOpen = open.value.includes(id);
		const branch = rowHasChildren(target);
		if (event.key === "ArrowDown") focusRow(root.value, target, "next");
		else if (event.key === "ArrowUp") focusRow(root.value, target, "previous");
		else if (event.key === "Home") focusRow(root.value, target, "first");
		else if (event.key === "End") focusRow(root.value, target, "last");
		else if (event.key === "ArrowRight" && branch && !isOpen) setOpen(id, true);
		else if (event.key === "ArrowRight" && branch) firstChildRow(target)?.focus();
		else if (event.key === "ArrowLeft" && branch && isOpen) setOpen(id, false);
		else if (event.key === "ArrowLeft") parentRow(target)?.focus();
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="tree"
			data-tree
			onClick={(event) => onClick(event)}
			onKeydown={(event) => {
				if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) event.preventDefault();
				onKeydown(event);
			}}
		>
			<TreeBranch nodes={nodes} level={1} label={label}>
				{{ node: slots.node }}
			</TreeBranch>
		</div>
	);
}
