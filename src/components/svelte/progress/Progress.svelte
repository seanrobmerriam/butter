<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface ProgressProps {
    value?: number;
    max?: number;
  }
</script>

<script lang="ts">
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "value" | "max" | "children" | "class" | "style" | "ref"
  > &
    ProgressProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    value = 0,
    max = 100,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const percentage = $derived(Math.min(Math.max((value / max) * 100, 0), 100));
</script>

<div
  class={["relative h-1 w-full overflow-hidden rounded-full bg-secondary", className]}
  role="progressbar"
  aria-valuenow={value}
  aria-valuemin="0"
  aria-valuemax={max}
  {style}
  bind:this={ref}
  {...attributes}
>
  <div
    class="h-full w-full flex-1 bg-primary transition-all"
    style:transform={`translateX(-${100 - percentage}%)`}
  ></div>
</div>
