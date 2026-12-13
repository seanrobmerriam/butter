<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { Folder01Icon, FolderOpenIcon } from "../icon/icons";
  import type { TreeNodeData } from "./nodes";

  export interface TreeBranchProps {
    nodes: TreeNodeData[];
    /** 1 for the tree's top level. */
    level: number;
    /** The tree's accessible name, at the top level. */
    label?: string;
  }

  const rowClasses =
    "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
</script>

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { TreeExpandedKey } from "./Tree.svelte";
  import TreeBranch from "./TreeBranch.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["ul"],
    "nodes" | "level" | "label" | "node" | "children" | "class" | "style" | "ref"
  > &
    TreeBranchProps & {
      node?: Snippet<[{ node: TreeNodeData; open: boolean }]>;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["ul"] | null;
    };

  let {
    nodes,
    level,
    label,
    node: nodeSnippet,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const none = $derived.by((): string[] => []);
  const expanded = hasContext(TreeExpandedKey)
    ? getContext<(typeof TreeExpandedKey)["__value"]>(TreeExpandedKey)
    : refObject(() => none);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<ul
  role={level === 1 ? "tree" : "group"}
  aria-label={level === 1 ? label : undefined}
  class={[level === 1 ? null : "ml-4 border-l pl-2", className]}
  {style}
  bind:this={ref}
  {...attributes}
>
  {#each nodes as node, index (node.id)}
    <li
      role="treeitem"
      aria-level={level}
      aria-setsize={nodes.length}
      aria-posinset={index + 1}
      aria-expanded={node.children ? (expanded.value.includes(node.id) ? "true" : "false") : undefined}
      class="tree-item"
      data-tree-item="true"
      data-state={expanded.value.includes(node.id) ? "open" : "closed"}
    >
      <svelte:element
        this={node.href && !node.children ? "a" : "div"}
        href={(node.href && !node.children ? "a" : "div") === "a" ? node.href && !node.children ? node.href : undefined : undefined}
        tabindex={level === 1 && index === 0 ? 0 : -1}
        class={rowClasses}
        data-tree-row="true"
        data-id={node.id}
        data-branch={node.children ? "" : undefined}
      >
        {#if node.children}
          <span class="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
            {#if expanded.value.includes(node.id)}
              <HugeIcon icon={FolderOpenIcon} class="size-4" />
            {:else}
              <HugeIcon icon={Folder01Icon} class="size-4" />
            {/if}
          </span>
        {/if}{#if nodeSnippet}{@render nodeSnippet({ node, open: expanded.value.includes(node.id) })}{:else}<span>{node.label}</span>{/if}
      </svelte:element
      >{#if node.children}
        <div data-tree-children="true" class={expanded.value.includes(node.id) ? null : "hidden"}>
          <TreeBranch nodes={node.children} level={level + 1} node={nodeSnippet} />
        </div>
      {/if}
    </li>
  {/each}
</ul>
