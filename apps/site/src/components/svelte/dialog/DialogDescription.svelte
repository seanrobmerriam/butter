<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { DialogIdsKey } from "./Dialog.svelte";
  import { type Snippet, getContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const ids = getContext<(typeof DialogIdsKey)["__value"] | undefined>(DialogIdsKey);
</script>

<div
  id={ids?.description}
  class={["text-sm text-muted-foreground", className]}
  data-dialog-description="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
