<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type CardSize = "default" | "sm";

  export interface CardProps {
    size?: CardSize;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "size" | "children" | "class" | "style" | "ref"> &
    CardProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    size = "default",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["rounded-lg border bg-card text-card-foreground", className]}
  data-slot="card"
  data-size={size}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
