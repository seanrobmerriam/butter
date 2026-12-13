<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { CommandIdKey } from "./Command.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const base = hasContext(CommandIdKey)
    ? getContext<(typeof CommandIdKey)["__value"]>(CommandIdKey)
    : "";
</script>

<div
  id={`${base}-list`}
  class={["max-h-[300px] overflow-y-auto overflow-x-hidden", className]}
  data-command-list="true"
  role="listbox"
  aria-label="Suggestions"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
