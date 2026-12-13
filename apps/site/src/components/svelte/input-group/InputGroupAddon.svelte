<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end";

  export interface InputGroupAddonProps {
    /** Where the addon sits: beside the input (`inline-*`) or above/below a textarea (`block-*`). */
    align?: InputGroupAddonAlign;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "align" | "children" | "class" | "style" | "ref"> &
    InputGroupAddonProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    align = "inline-start",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["flex items-center gap-1 text-muted-foreground", align === "inline-start" || align === "inline-end" ? "px-3" : "px-3 py-2", className]}
  data-input-group-addon="true"
  data-align={align}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
