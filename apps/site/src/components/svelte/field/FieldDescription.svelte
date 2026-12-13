<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { FieldIdsKey } from "./Field.svelte";
  import { type Snippet, getContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["p"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["p"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const ids = getContext<(typeof FieldIdsKey)["__value"] | undefined>(FieldIdsKey);
</script>

<p
  id={ids?.description}
  class={["text-sm text-muted-foreground", className]}
  data-field-description="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</p>
