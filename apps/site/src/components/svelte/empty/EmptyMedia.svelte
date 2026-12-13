<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface EmptyMediaProps {
    variant?: "default" | "icon";
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "variant" | "children" | "class" | "style" | "ref"> &
    EmptyMediaProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    variant = "default",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["flex items-center justify-center", variant === "icon"
    ? "rounded-full bg-muted/60 p-2.5 [&_svg]:size-5 [&_svg]:text-muted-foreground"
    : null, className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
