import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { Folder01Icon, FolderOpenIcon } from "../icon/icons";
import { TreeExpandedKey } from "./Tree";
import type { TreeNodeData } from "./nodes";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface TreeBranchProps {
  nodes: TreeNodeData[];
  /** 1 for the tree's top level. */
  level: number;
  /** The tree's accessible name, at the top level. */
  label?: string;
}

export interface TreeBranchSlots {
  renderNode?: (props: { node: TreeNodeData; open: boolean }) => ReactNode;
}

export type TreeBranchAttributes = Omit<
  ComponentPropsWithRef<"ul">,
  "nodes" | "level" | "label" | "renderNode" | "children"
>;

const rowClasses =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function TreeBranch({
  nodes,
  level,
  label,
  renderNode,
  className,
  style,
  ...attributes
}: TreeBranchProps & TreeBranchSlots & TreeBranchAttributes) {
  const none = useMemo((): string[] => [], []);
  const expanded = use(TreeExpandedKey) ?? refObject(none);

  return (
    <ul
      role={level === 1 ? "tree" : "group"}
      aria-label={level === 1 ? label : undefined}
      className={cx(level === 1 ? null : "ml-4 border-l pl-2", className)}
      style={style}
      {...attributes}
    >
      {nodes.map((node, index) => (
        <li
          key={node.id}
          role="treeitem"
          aria-level={level}
          aria-setsize={nodes.length}
          aria-posinset={index + 1}
          aria-expanded={
            node.children ? (expanded.value.includes(node.id) ? "true" : "false") : undefined
          }
          className="tree-item"
          data-tree-item="true"
          data-state={expanded.value.includes(node.id) ? "open" : "closed"}
        >
          {(() => {
            const Tag = node.href && !node.children ? "a" : "div";
            return (
              <Tag
                href={
                  Tag === "a" ? (node.href && !node.children ? node.href : undefined) : undefined
                }
                tabIndex={level === 1 && index === 0 ? 0 : -1}
                className={cx(rowClasses)}
                data-tree-row="true"
                data-id={node.id}
                data-branch={node.children ? "" : undefined}
              >
                {node.children ? (
                  <span
                    className="inline-flex shrink-0 items-center justify-center"
                    aria-hidden="true"
                  >
                    {expanded.value.includes(node.id) ? (
                      <HugeIcon icon={FolderOpenIcon} className="size-4" />
                    ) : (
                      <HugeIcon icon={Folder01Icon} className="size-4" />
                    )}
                  </span>
                ) : null}
                {renderNode?.({ node, open: expanded.value.includes(node.id) }) ?? (
                  <span>{node.label}</span>
                )}
              </Tag>
            );
          })()}
          {node.children ? (
            <div
              data-tree-children="true"
              className={cx(expanded.value.includes(node.id) ? null : "hidden")}
            >
              <TreeBranch nodes={node.children} level={level + 1} renderNode={renderNode} />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=TreeBranch.tsx.map
