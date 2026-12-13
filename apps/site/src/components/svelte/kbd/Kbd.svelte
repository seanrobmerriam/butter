<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["kbd"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["kbd"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();
</script>

<kbd
  class={["inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded border border-border bg-muted font-mono text-[10px] font-medium text-muted-foreground select-none", className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</kbd>
