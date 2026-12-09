<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

  export interface ScrollAreaProps {
    orientation?: ScrollAreaOrientation;
  }

  const overflowStyles: Record<ScrollAreaOrientation, string> = {
    vertical: "overflow-y-auto overflow-x-hidden",
    horizontal: "overflow-x-auto overflow-y-hidden",
    both: "overflow-auto",
  };
  const scrollbarStyles = [
    // Standard properties (Firefox, Chromium 121+)
    "[scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]",
    // WebKit fallback (Safari)
    "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2",
    "[&::-webkit-scrollbar-track]:bg-transparent",
    "[&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full",
  ].join(" ");
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "orientation" | "children" | "class" | "style" | "ref"
  > &
    ScrollAreaProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    orientation = "vertical",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["relative", overflowStyles[orientation], scrollbarStyles, className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
