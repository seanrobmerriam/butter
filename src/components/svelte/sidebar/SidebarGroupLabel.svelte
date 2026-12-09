<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();
</script>

<div
  class={["px-2 py-1 text-xs font-medium text-sidebar-foreground/70", className]}
  data-sidebar-group-label="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
