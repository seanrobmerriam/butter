import { KeyedFor } from "../_unframework/KeyedFor";
import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { Folder01Icon, FolderOpenIcon } from "../icon/icons";
import { TreeExpandedKey } from "./Tree";
import type { TreeNodeData } from "./nodes";
import { type ComponentProps, type JSX, Show, createMemo, splitProps, useContext } from "solid-js";
import { Dynamic } from "solid-js/web";

export interface TreeBranchProps {
  nodes: TreeNodeData[];
  /** 1 for the tree's top level. */
  level: number;
  /** The tree's accessible name, at the top level. */
  label?: string;
}

export interface TreeBranchSlots {
  node?: (props: { node: TreeNodeData; open: boolean }) => JSX.Element;
}

const rowClasses =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function TreeBranch(
  props: TreeBranchProps &
    TreeBranchSlots &
    Omit<ComponentProps<"ul">, "nodes" | "level" | "label" | "node" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const [, others] = splitProps(props, ["nodes", "level", "label", "node", "class"]);

  const none = createMemo((): string[] => []);
  const expanded = useContext(TreeExpandedKey) ?? {
    get value() {
      return none();
    },
  };

  return (
    <ul
      role={props.level === 1 ? "tree" : "group"}
      aria-label={props.level === 1 ? props.label : undefined}
      class={cx(props.level === 1 ? null : "ml-4 border-l pl-2", props.class)}
      {...others}
    >
      <KeyedFor each={props.nodes} by={(node) => node.id}>
        {(node) => (
          <li
            role="treeitem"
            aria-level={props.level}
            aria-setsize={props.nodes.length}
            aria-posinset={node.index + 1}
            aria-expanded={
              node.value.children
                ? expanded.value.includes(node.value.id)
                  ? "true"
                  : "false"
                : undefined
            }
            class="tree-item"
            data-tree-item="true"
            data-state={expanded.value.includes(node.value.id) ? "open" : "closed"}
          >
            <Dynamic
              component={node.value.href && !node.value.children ? "a" : "div"}
              href={
                (node.value.href && !node.value.children ? "a" : "div") === "a"
                  ? node.value.href && !node.value.children
                    ? node.value.href
                    : undefined
                  : undefined
              }
              tabindex={props.level === 1 && node.index === 0 ? 0 : -1}
              class={cx(rowClasses)}
              data-tree-row="true"
              data-id={node.value.id}
              data-branch={node.value.children ? "" : undefined}
            >
              <Show when={node.value.children ? { node: node.value } : undefined}>
                {(narrowed) => (
                  <span class="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
                    <Show
                      when={expanded.value.includes(narrowed().node.id)}
                      fallback={<HugeIcon icon={Folder01Icon} class="size-4" />}
                    >
                      <HugeIcon icon={FolderOpenIcon} class="size-4" />
                    </Show>
                  </span>
                )}
              </Show>
              {props.node?.({ node: node.value, open: expanded.value.includes(node.value.id) }) ?? (
                <span>{node.value.label}</span>
              )}
            </Dynamic>
            <Show keyed when={node.value.children ? { node_1: node.value } : undefined}>
              {({ node_1 }) => (
                <div
                  data-tree-children="true"
                  class={cx(expanded.value.includes(node_1.id) ? null : "hidden")}
                >
                  <TreeBranch nodes={node_1.children} level={props.level + 1} node={props.node} />
                </div>
              )}
            </Show>
          </li>
        )}
      </KeyedFor>
    </ul>
  );
}
//# sourceMappingURL=TreeBranch.tsx.map
