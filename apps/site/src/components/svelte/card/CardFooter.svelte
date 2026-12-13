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
  class={["flex items-center p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0", className]}
  data-slot="card-footer"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
