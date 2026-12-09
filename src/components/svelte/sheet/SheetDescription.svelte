<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { SheetIdsKey } from "./Sheet.svelte";
  import { type Snippet, getContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["p"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["p"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const ids = getContext<(typeof SheetIdsKey)["__value"] | undefined>(SheetIdsKey);
</script>

<p
  id={ids?.description}
  class={["text-sm text-muted-foreground", className]}
  data-sheet-description="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</p>
