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
  class={["text-sm font-medium [[data-state=completed]_&]:text-primary [[data-state=active]_&]:text-foreground [[data-state=upcoming]_&]:text-muted-foreground", className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
