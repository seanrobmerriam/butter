<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { AlertDialogIdsKey } from "./AlertDialog.svelte";
  import { type Snippet, getContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const ids = getContext<(typeof AlertDialogIdsKey)["__value"] | undefined>(AlertDialogIdsKey);
</script>

<div
  id={ids?.description}
  class={["text-sm text-muted-foreground", className]}
  data-alert-dialog-description="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
