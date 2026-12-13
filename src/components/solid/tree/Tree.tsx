import TreeBranch from "./TreeBranch";
import {
  type TreeNodeData,
  firstChildRow,
  focusRow,
  parentRow,
  rowHasChildren,
  rowId,
} from "./nodes";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  mergeProps,
  onCleanup,
  splitProps,
} from "solid-js";

export interface TreeProps {
  nodes: TreeNodeData[];
  label?: string;
  /** The branches open at first, when `v-model:expanded` isn't bound. */
  defaultExpanded?: string[];
}

export interface TreeModels {
  expanded?: string[];
  onExpandedChange?: (value: string[]) => void;
}

export interface TreeSlots {
  node?: (props: { node: TreeNodeData; open: boolean }) => JSX.Element;
}

export const TreeExpandedKey = createContext<{ readonly value: string[] }>();

export default function Tree(
  rawProps: TreeProps &
    TreeModels &
    TreeSlots &
    Omit<
      ComponentProps<"div">,
      | "nodes"
      | "label"
      | "defaultExpanded"
      | "node"
      | "expanded"
      | "style"
      | "onClick"
      | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const defaults: Required<Pick<TreeProps, "label" | "defaultExpanded">> = {
    label: "Tree navigation",
    defaultExpanded: [],
  };
  const props = mergeProps(defaults, rawProps);
  const [, others] = splitProps(props, [
    "nodes",
    "label",
    "defaultExpanded",
    "node",
    "expanded",
    "onExpandedChange",
    "class",
    "onClick",
    "onKeyDown",
  ]);

  const [localExpanded, setLocalExpanded] = createSignal<string[]>();
  const expanded = () => (props.expanded === undefined ? localExpanded() : props.expanded);

  function setExpanded(next: string[]) {
    setLocalExpanded(next);
    props.onExpandedChange?.(next);
  }

  let root: HTMLDivElement | null = null;
  const open = createMemo(() => expanded() ?? props.defaultExpanded);

  function setOpen(id: string, value: boolean) {
    const current = open();
    if (value && !current.includes(id)) setExpanded([...current, id]);
    else if (!value && current.includes(id)) setExpanded(current.filter((other) => other !== id));
  }

  function onClick(event: MouseEvent) {
    const id = rowId(event.target);
    if (id !== null && rowHasChildren(event.target)) setOpen(id, !open().includes(id));
  }

  function onKeydown(event: KeyboardEvent) {
    const target = event.target;
    const id = rowId(target);
    if (id === null) return;
    const isOpen = open().includes(id);
    const branch = rowHasChildren(target);
    if (event.key === "ArrowDown") focusRow(root, target, "next");
    else if (event.key === "ArrowUp") focusRow(root, target, "previous");
    else if (event.key === "Home") focusRow(root, target, "first");
    else if (event.key === "End") focusRow(root, target, "last");
    else if (event.key === "ArrowRight" && branch && !isOpen) setOpen(id, true);
    else if (event.key === "ArrowRight" && branch) firstChildRow(target)?.focus();
    else if (event.key === "ArrowLeft" && branch && isOpen) setOpen(id, false);
    else if (event.key === "ArrowLeft") parentRow(target)?.focus();
  }

  return (
    <TreeExpandedKey.Provider
      value={{
        get value() {
          return open();
        },
      }}
    >
      <div
        ref={(element) => {
          root = element;
          onCleanup(() => {
            root = null;
          });
        }}
        role="presentation"
        class={props.class ? `tree ${props.class}` : "tree"}
        data-tree="true"
        onClick={(event) => {
          onClick(event);
          props.onClick?.(event);
        }}
        onKeyDown={(event) => {
          if (
            ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
          )
            event.preventDefault();
          onKeydown(event);
          props.onKeyDown?.(event);
        }}
        {...others}
      >
        <TreeBranch nodes={props.nodes} level={1} label={props.label} node={props.node} />
      </div>
    </TreeExpandedKey.Provider>
  );
}
//# sourceMappingURL=Tree.tsx.map
