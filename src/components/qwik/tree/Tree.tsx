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
  $,
  type CSSProperties,
  type ClassList,
  type JSXOutput,
  type PropsOf,
  type QRL,
  type ReadonlySignal,
  type Signal,
  component$,
  createContextId,
  sync$,
  useComputed$,
  useContextProvider,
  useSignal,
} from "@qwik.dev/core";

export interface TreeProps {
  nodes: TreeNodeData[];
  label?: string;
  /** The branches open at first, when `v-model:expanded` isn't bound. */
  defaultExpanded?: string[];
}

export interface TreeModels {
  expanded?: string[];
  onExpandedChange$?: QRL<(expanded: string[]) => void>;
}

export interface TreeSlots {
  node$?: QRL<(props: { node: TreeNodeData; open: boolean }) => JSXOutput>;
}

export const TreeExpandedKey = createContextId<ReadonlySignal<string[]>>(
  "astroaccess.tree.expanded",
);

export default component$<
  TreeProps &
    TreeModels &
    TreeSlots &
    Omit<
      PropsOf<"div">,
      | "nodes"
      | "label"
      | "defaultExpanded"
      | "expanded"
      | "onExpandedChange$"
      | "node$"
      | "class"
      | "style"
      | "ref"
    > & { class?: ClassList; style?: CSSProperties; ref?: Signal<Element | undefined> }
>(
  ({
    nodes,
    label = "Tree navigation",
    defaultExpanded = [],
    expanded: expandedProp,
    onExpandedChange$,
    node$,
    class: className,
    style,
    onClick$,
    onKeyDown$,
    ref,
    ...attributes
  }) => {
    const expandedLocal = useSignal<string[]>();
    const expanded = useComputed$(() =>
      expandedProp === undefined ? expandedLocal.value : expandedProp,
    );

    const setExpanded = $(async (next: string[]) => {
      if (expandedProp === undefined) expandedLocal.value = next;
      await onExpandedChange$?.(next);
    });

    const root = useSignal<HTMLDivElement>();
    const open = useComputed$(() => expanded.value ?? defaultExpanded);

    useContextProvider(TreeExpandedKey, open);

    const setOpen = $(async (id: string, value: boolean) => {
      const current = open.value;
      if (value && !current.includes(id)) await setExpanded([...current, id]);
      else if (!value && current.includes(id))
        await setExpanded(current.filter((other) => other !== id));
    });

    const onClick = $(async (event: MouseEvent) => {
      const id = rowId(event.target);
      if (id !== null && rowHasChildren(event.target)) await setOpen(id, !open.value.includes(id));
    });

    const onKeydown = $(async (event: KeyboardEvent) => {
      const target = event.target;
      const id = rowId(target);
      if (id === null) return;
      const isOpen = open.value.includes(id);
      const branch = rowHasChildren(target);
      if (event.key === "ArrowDown") focusRow(root.value ?? null, target, "next");
      else if (event.key === "ArrowUp") focusRow(root.value ?? null, target, "previous");
      else if (event.key === "Home") focusRow(root.value ?? null, target, "first");
      else if (event.key === "End") focusRow(root.value ?? null, target, "last");
      else if (event.key === "ArrowRight" && branch && !isOpen) await setOpen(id, true);
      else if (event.key === "ArrowRight" && branch) firstChildRow(target)?.focus();
      else if (event.key === "ArrowLeft" && branch && isOpen) await setOpen(id, false);
      else if (event.key === "ArrowLeft") parentRow(target)?.focus();
    });

    return (
      <div
        ref={(element) => {
          root.value = element;
          if (ref) ref.value = element;
        }}
        role="presentation"
        class={["tree", className]}
        data-tree="true"
        onClick$={[$((event: PointerEvent) => onClick(event)), onClick$]}
        onKeyDown$={[
          sync$((event: KeyboardEvent) => {
            if (
              ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
            )
              event.preventDefault();
          }),
          $(async (event: KeyboardEvent) => {
            await onKeydown(event);
          }),
          onKeyDown$,
        ]}
        style={style}
        {...attributes}
      >
        <TreeBranch nodes={nodes} level={1} label={label} node$={node$} />
      </div>
    );
  },
);
//# sourceMappingURL=Tree.tsx.map
