import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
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
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  createContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface TreeProps {
  nodes: TreeNodeData[];
  label?: string;
  /** The branches open at first, when `v-model:expanded` isn't bound. */
  defaultExpanded?: string[];
}

export interface TreeModels {
  expanded?: string[];
  onExpandedChange?: (value: string[] | undefined) => void;
}

export interface TreeSlots {
  renderNode?: (props: { node: TreeNodeData; open: boolean }) => ReactNode;
}

export type TreeAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "nodes"
  | "label"
  | "defaultExpanded"
  | "expanded"
  | "onExpandedChange"
  | "renderNode"
  | "children"
>;

export const TreeExpandedKey = createContext<{ readonly value: string[] } | undefined>(undefined);

export default function Tree({
  nodes,
  label = "Tree navigation",
  defaultExpanded = [],
  expanded: expandedProp,
  onExpandedChange,
  renderNode,
  className,
  style,
  onClick: onClick_1,
  onKeyDown,
  ref,
  ...attributes
}: TreeProps & TreeModels & TreeSlots & TreeAttributes) {
  const [localExpanded, setLocalExpanded] = useState<{ value: string[] | undefined }>({
    value: undefined,
  });
  const expanded = expandedProp === undefined ? localExpanded.value : expandedProp;
  const expandedRef = useRef(expanded);

  useLayoutEffect(() => {
    expandedRef.current = expanded;
  });

  const root = useRef<HTMLDivElement>(null);
  const open = useMemo(() => expanded ?? defaultExpanded, [expanded, defaultExpanded]);

  function currentOpen() {
    return expandedRef.current ?? defaultExpanded;
  }

  const treeExpandedValue = refObject(open);

  function setOpen(id: string, value: boolean) {
    const current = currentOpen();
    if (value && !current.includes(id)) {
      expandedRef.current = [...current, id];
      setLocalExpanded({ value: expandedRef.current });
      onExpandedChange?.(expandedRef.current);
    } else if (!value && current.includes(id)) {
      expandedRef.current = current.filter((other) => other !== id);
      setLocalExpanded({ value: expandedRef.current });
      onExpandedChange?.(expandedRef.current);
    }
  }

  function onClick(event: MouseEvent) {
    const id = rowId(event.target);
    if (id !== null && rowHasChildren(event.target)) setOpen(id, !currentOpen().includes(id));
  }

  function onKeydown(event: KeyboardEvent) {
    const target = event.target;
    const id = rowId(target);
    if (id === null) return;
    const isOpen = currentOpen().includes(id);
    const branch = rowHasChildren(target);
    if (event.key === "ArrowDown") focusRow(root.current, target, "next");
    else if (event.key === "ArrowUp") focusRow(root.current, target, "previous");
    else if (event.key === "Home") focusRow(root.current, target, "first");
    else if (event.key === "End") focusRow(root.current, target, "last");
    else if (event.key === "ArrowRight" && branch && !isOpen) setOpen(id, true);
    else if (event.key === "ArrowRight" && branch) firstChildRow(target)?.focus();
    else if (event.key === "ArrowLeft" && branch && isOpen) setOpen(id, false);
    else if (event.key === "ArrowLeft") parentRow(target)?.focus();
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <TreeExpandedKey value={treeExpandedValue}>
      <div
        ref={rootRef}
        role="presentation"
        className={cx("tree", className)}
        data-tree="true"
        onClick={(event) => {
          onClick(event);
          onClick_1?.(event);
        }}
        onKeyDown={(event) => {
          if (
            ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
          )
            event.preventDefault();
          onKeydown(event);
          onKeyDown?.(event);
        }}
        style={style}
        {...attributes}
      >
        <TreeBranch nodes={nodes} level={1} label={label} renderNode={renderNode} />
      </div>
    </TreeExpandedKey>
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
//# sourceMappingURL=Tree.tsx.map
