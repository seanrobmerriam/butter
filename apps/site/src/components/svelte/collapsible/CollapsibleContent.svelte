<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(CollapsibleOpenKey)
    ? getContext<(typeof CollapsibleOpenKey)["__value"]>(CollapsibleOpenKey)
    : refObject(() => closed);
  const id = getContext<(typeof CollapsibleContentIdKey)["__value"] | undefined>(
    CollapsibleContentIdKey,
  );

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  {id}
  class={["overflow-hidden", open.value ? null : "hidden", className]}
  data-collapsible-content="true"
  data-state={open.value ? "open" : "closed"}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
