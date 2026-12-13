import HugeIcon from "../icon/HugeIcon";
import { Folder01Icon, FolderOpenIcon } from "../icon/icons";
import { TreeExpandedKey } from "./Tree";
import type { TreeNodeData } from "./nodes";
import {
  type CSSProperties,
  type ClassList,
  type JSXOutput,
  type PropsOf,
  type QRL,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface TreeBranchProps {
  nodes: TreeNodeData[];
  /** 1 for the tree's top level. */
  level: number;
  /** The tree's accessible name, at the top level. */
  label?: string;
}

export interface TreeBranchSlots {
  node$?: QRL<(props: { node: TreeNodeData; open: boolean }) => JSXOutput>;
}

const rowClasses =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const TreeBranch = component$<
  TreeBranchProps &
    TreeBranchSlots &
    Omit<PropsOf<"ul">, "nodes" | "level" | "label" | "node$" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ nodes, level, label, node$, class: className, style, ...attributes }) => {
  const none = useComputed$((): string[] => []);
  const expanded = useContext(TreeExpandedKey, (provided?) =>
    provided === undefined ? none : provided,
  );

  return (
    <ul
      role={level === 1 ? "tree" : "group"}
      aria-label={level === 1 ? label : undefined}
      class={[level === 1 ? null : "ml-4 border-l pl-2", className]}
      style={style}
      {...attributes}
    >
      {nodes.map((node, index) => {
        const Tag = node.href && !node.children ? "a" : "div";

        return (
          <li
            key={node.id}
            role="treeitem"
            aria-level={level}
            aria-setsize={nodes.length}
            aria-posinset={index + 1}
            aria-expanded={
              node.children ? (expanded.value.includes(node.id) ? "true" : "false") : undefined
            }
            class="tree-item"
            data-tree-item="true"
            data-state={expanded.value.includes(node.id) ? "open" : "closed"}
          >
            <>
              <Tag
                href={
                  Tag === "a" ? (node.href && !node.children ? node.href : undefined) : undefined
                }
                tabIndex={level === 1 && index === 0 ? 0 : -1}
                class={rowClasses}
                data-tree-row="true"
                data-id={node.id}
                data-branch={node.children ? "" : undefined}
              >
                <>
                  {node.children ? (
                    <span
                      class="inline-flex shrink-0 items-center justify-center"
                      aria-hidden="true"
                    >
                      {expanded.value.includes(node.id) ? (
                        <HugeIcon icon={FolderOpenIcon} class={["size-4"]} />
                      ) : (
                        <HugeIcon icon={Folder01Icon} class={["size-4"]} />
                      )}
                    </span>
                  ) : null}
                </>
                {node$?.({ node, open: expanded.value.includes(node.id) }) ?? (
                  <span>{node.label}</span>
                )}
              </Tag>
            </>
            {node.children ? (
              <div
                data-tree-children="true"
                class={expanded.value.includes(node.id) ? null : "hidden"}
              >
                <TreeBranch nodes={node.children} level={level + 1} node$={node$} />
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
});
export default TreeBranch;
//# sourceMappingURL=TreeBranch.tsx.map
