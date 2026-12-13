<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import {
    type TreeNodeData,
    firstChildRow,
    focusRow,
    parentRow,
    rowHasChildren,
    rowId,
  } from "./nodes";

  export interface TreeProps {
    nodes: TreeNodeData[];
    label?: string;
    /** The branches open at first, when `v-model:expanded` isn't bound. */
    defaultExpanded?: string[];
  }

  export const TreeExpandedKey = Symbol("astroaccess.tree.expanded") as symbol & {
    readonly __value: { readonly value: string[] };
  };
</script>

<script lang="ts">
  import TreeBranch from "./TreeBranch.svelte";
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "nodes"
    | "label"
    | "defaultExpanded"
    | "expanded"
    | "node"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    TreeProps & {
      expanded?: string[];
      node?: Snippet<[{ node: TreeNodeData; open: boolean }]>;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    nodes,
    label = "Tree navigation",
    defaultExpanded = [],
    expanded = $bindable(),
    node,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    onkeydown,
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  const open = $derived(expanded ?? defaultExpanded);

  setContext(
    TreeExpandedKey,
    refObject(() => open),
  );

  function setOpen(id: string, value: boolean) {
    const current = open;
    if (value && !current.includes(id)) expanded = [...current, id];
    else if (!value && current.includes(id)) expanded = current.filter((other) => other !== id);
  }

  function onClick(event: MouseEvent) {
    const id = rowId(event.target);
    if (id !== null && rowHasChildren(event.target)) setOpen(id, !open.includes(id));
  }

  function onKeydown(event: KeyboardEvent) {
    const target = event.target;
    const id = rowId(target);
    if (id === null) return;
    const isOpen = open.includes(id);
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

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  role="presentation"
  class={["tree", className]}
  data-tree="true"
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  onkeydown={(event) => {
    if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) event.preventDefault();
    onKeydown(event);
    onkeydown?.(event);
  }}
  {style}
  {...attributes}
>
  <TreeBranch {nodes} level={1} {label} {node} />
</div>
