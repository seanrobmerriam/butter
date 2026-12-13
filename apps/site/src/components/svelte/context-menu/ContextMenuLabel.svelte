<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface ContextMenuLabelProps {
    /** Indents the label to line up with checkbox and radio items. */
    inset?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "inset" | "children" | "class" | "style" | "ref"> &
    ContextMenuLabelProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    inset = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["px-2 py-1.5 text-sm font-semibold", inset ? "pl-8" : null, className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
