<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface FieldLabelProps {
    /** Shows a required marker after the text. */
    required?: boolean;
  }
</script>

<script lang="ts">
  import { FieldIdsKey } from "./Field.svelte";
  import { type Snippet, getContext } from "svelte";
  import type { ClassValue, HTMLLabelAttributes } from "svelte/elements";

  type Props = Omit<HTMLLabelAttributes, "required" | "children" | "class" | "style" | "ref"> &
    FieldLabelProps & {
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

  const ids = getContext<(typeof FieldIdsKey)["__value"] | undefined>(FieldIdsKey);
</script>

<label
  for={ids?.control}
  class={["text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className]}
  data-field-label="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}{#if required}<span class="text-destructive ml-1">*</span>{/if}</label>
