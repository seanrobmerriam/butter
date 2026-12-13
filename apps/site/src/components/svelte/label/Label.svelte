<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface LabelProps {
    /** Shows a required marker after the text. */
    required?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLLabelAttributes } from "svelte/elements";

  type Props = Omit<HTMLLabelAttributes, "required" | "children" | "class" | "style" | "ref"> &
    LabelProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["label"] | null;
    };

  let {
    required = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<label
  class={["text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}{#if required}<span class="text-destructive ml-1">*</span>{/if}</label>
