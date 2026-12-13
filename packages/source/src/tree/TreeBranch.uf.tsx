import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Folder01Icon, FolderOpenIcon } from "../icon/icons";
import type { TreeNodeData } from "./nodes";
import { TreeExpandedKey } from "./Tree.uf.tsx";

export interface TreeBranchProps {
	nodes: TreeNodeData[];
	/** 1 for the tree's top level. */
	level: number;
	/** The tree's accessible name, at the top level. */
	label?: string;
}

const rowClasses =
	"flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** One level of a Tree: the tree itself at level 1, a group of a branch's children below. */
export default function TreeBranch({ nodes, level, label }: TreeBranchProps) {
	const slots = defineSlots<{ node?(props: { node: TreeNodeData; open: boolean }): Element }>();
	const none = computed((): string[] => []);
	const expanded = inject(TreeExpandedKey, none);
	return (
		<ul
			role={level === 1 ? "tree" : "group"}
			aria-label={level === 1 ? label : undefined}
			class={level === 1 ? null : "ml-4 border-l pl-2"}
		>
			{nodes.map((node, index) => (
				<li
					key={node.id}
					role="treeitem"
					aria-level={level}
					aria-setsize={nodes.length}
					aria-posinset={index + 1}
					aria-expanded={node.children ? (expanded.value.includes(node.id) ? "true" : "false") : undefined}
					class="tree-item"
					data-tree-item
					data-state={expanded.value.includes(node.id) ? "open" : "closed"}
				>
					<component
						is={node.href && !node.children ? "a" : "div"}
						href={node.href && !node.children ? node.href : undefined}
						tabindex={level === 1 && index === 0 ? 0 : -1}
						class={rowClasses}
						data-tree-row
						data-id={node.id}
						data-branch={node.children ? "" : undefined}
					>
						{node.children ? (
							<span class="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
								{expanded.value.includes(node.id) ? (
									<HugeIcon icon={FolderOpenIcon} class="size-4" />
								) : (
									<HugeIcon icon={Folder01Icon} class="size-4" />
								)}
							</span>
						) : null}
						{slots.node?.({ node, open: expanded.value.includes(node.id) }) ?? <span>{node.label}</span>}
					</component>
					{node.children ? (
						<div data-tree-children class={expanded.value.includes(node.id) ? null : "hidden"}>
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
