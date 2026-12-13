<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type ButtonGroupOrientation = "horizontal" | "vertical";

  export interface ButtonGroupProps {
    orientation?: ButtonGroupOrientation;
  }

  const orientationStyles: Record<ButtonGroupOrientation, string> = {
    horizontal: [
      "flex-row",
      "[&>*:not(:first-child):not(:last-child)]:rounded-none",
      "[&>*:first-child:not(:last-child)]:rounded-r-none",
      "[&>*:last-child:not(:first-child)]:rounded-l-none",
      "[&>*:not(:first-child)]:-ml-px",
    ].join(" "),
    vertical: [
      "flex-col",
      "[&>*:not(:first-child):not(:last-child)]:rounded-none",
      "[&>*:first-child:not(:last-child)]:rounded-b-none",
      "[&>*:last-child:not(:first-child)]:rounded-t-none",
      "[&>*:not(:first-child)]:-mt-px",
    ].join(" "),
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "orientation" | "children" | "class" | "style" | "ref"
  > &
    ButtonGroupProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    orientation = "horizontal",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  role="group"
  class={["inline-flex", orientationStyles[orientation], className]}
  data-orientation={orientation}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
