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
  role="group"
  aria-roledescription="slide"
  class={["min-w-0 shrink-0 grow-0 basis-[var(--carousel-slide)] snap-start", className]}
  data-carousel-item="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
