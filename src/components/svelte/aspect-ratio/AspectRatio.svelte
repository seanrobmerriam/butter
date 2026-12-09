<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface AspectRatioProps {
    /** Width divided by height (default 16 / 9). */
    ratio?: number;
  }
</script>

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "ratio" | "children" | "class" | "style" | "ref"> &
    AspectRatioProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    ratio = 1.7777777777777777,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["relative w-full", className]}
  style={mergeStyle({ "padding-bottom": `${100 / ratio}%` }, style)}
  bind:this={ref}
  {...attributes}
>
  <div class="absolute inset-0">{@render children?.()}</div>
</div>
