<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { DialogIdsKey } from "./Dialog.svelte";
  import { type Snippet, getContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["h2"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["h2"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const ids = getContext<(typeof DialogIdsKey)["__value"] | undefined>(DialogIdsKey);
</script>

<h2
  id={ids?.title}
  class={["text-lg font-semibold leading-none tracking-tight", className]}
  data-dialog-title="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</h2>
