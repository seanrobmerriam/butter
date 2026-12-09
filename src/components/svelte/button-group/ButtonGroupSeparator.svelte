<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type ButtonGroupSeparatorOrientation = "horizontal" | "vertical";

  export interface ButtonGroupSeparatorProps {
    orientation?: ButtonGroupSeparatorOrientation;
  }
</script>

<script lang="ts">
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "orientation" | "children" | "class" | "style" | "ref"
  > &
    ButtonGroupSeparatorProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    orientation = "vertical",
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  role="separator"
  aria-orientation={orientation}
  class={["bg-border self-stretch", orientation === "horizontal" ? "h-px w-full" : "w-px", className]}
  {style}
  bind:this={ref}
  {...attributes}
></div>
