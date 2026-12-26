import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Folder01Icon, FolderOpenIcon } from "../icon/icons";
import type { TreeNodeData } from "./nodes";
import { TreeExpandedKey, TreeSelectedKey } from "./Tree.uf.tsx";

export interface TreeBranchProps {
	nodes: TreeNodeData[];
	/** 1 for the tree's top level. */
	level: number;
	/** The tree's accessible name, at the top level. */
	label?: string;
}

// The item (the `treeitem`) takes focus, as the WAI-ARIA tree pattern has it; its row shows the
// focus ring through a parent selector, so the open branch's children don't get it too.
const itemClasses = "outline-none";
const rowClasses =
	"flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground [:focus-visible>&]:ring-[3px] [:focus-visible>&]:ring-ring/50 [[aria-selected=true]>&]:bg-accent [[aria-selected=true]>&]:text-accent-foreground";

/** One level of a Tree: the tree itself at level 1, a group of a branch's children below. */
export default function TreeBranch({ nodes, level, label }: TreeBranchProps) {
	const slots = defineSlots<{ node?(props: { node: TreeNodeData; open: boolean }): Element }>();
	const none = computed((): string[] => []);
	const expanded = inject(TreeExpandedKey, none);
	const unselectable = computed((): string | null => null);
	const selected = inject(TreeSelectedKey, unselectable);
	return (
		<ul
			role={level === 1 ? "tree" : "group"}
			aria-label={level === 1 ? label : undefined}
			class={level === 1 ? null : "ms-4 border-s ps-2"}
			data-slot={level === 1 ? "tree-root" : "tree-group"}
		>
			{nodes.map((node, index) => (
				<li
					key={node.id}
					role="treeitem"
					aria-level={level}
					aria-setsize={nodes.length}
					aria-posinset={index + 1}
					aria-expanded={node.children ? (expanded.value.includes(node.id) ? "true" : "false") : undefined}
					aria-selected={selected.value === null || node.children ? undefined : selected.value === node.id ? "true" : "false"}
					tabindex={level === 1 && index === 0 ? 0 : -1}
					class={itemClasses}
					data-slot="tree-item"
					data-id={node.id}
					data-branch={node.children ? "" : undefined}
					data-state={expanded.value.includes(node.id) ? "open" : "closed"}
				>
					<component
						is={node.href && !node.children ? "a" : "div"}
						href={node.href && !node.children ? node.href : undefined}
						tabindex={node.href && !node.children ? -1 : undefined}
						class={rowClasses}
						data-slot="tree-row"
					>
						{node.children ? (
							<span class="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
								<HugeIcon icon={Folder01Icon} class="size-4 [[data-state=open]>[data-slot=tree-row]_&]:hidden" />
								<HugeIcon icon={FolderOpenIcon} class="hidden size-4 [[data-state=open]>[data-slot=tree-row]_&]:block" />
							</span>
						) : null}
						{slots.node?.({ node, open: expanded.value.includes(node.id) }) ?? <span>{node.label}</span>}
					</component>
					{node.children ? (
						<div
							data-slot="tree-children"
							data-state={expanded.value.includes(node.id) ? "open" : "closed"}
							class="data-[state=closed]:hidden"
						>
							<TreeBranch nodes={node.children} level={level + 1}>
								{{ node: slots.node }}
							</TreeBranch>
						</div>
					) : null}
				</li>
			))}
		</ul>
	);
}
