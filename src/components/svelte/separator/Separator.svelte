<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface SeparatorProps {
    orientation?: "horizontal" | "vertical";
    /** A purely visual separator, hidden from assistive technology. */
    decorative?: boolean;
  }
</script>

<script lang="ts">
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "orientation" | "decorative" | "children" | "class" | "style" | "ref"
  > &
    SeparatorProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    orientation = "horizontal",
    decorative = true,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["not-prose shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className]}
  role={decorative ? "none" : "separator"}
  aria-orientation={decorative ? undefined : orientation}
  {style}
  bind:this={ref}
  {...attributes}
></div>
