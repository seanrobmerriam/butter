<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { clickTarget } from "../lib/dom";
  import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["span"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["span"] | null;
  };

  let {
    children,
    class: className,
    style,
    ref = $bindable(null),
    onkeydown,
    ...attributes
  }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(CollapsibleOpenKey)
    ? getContext<(typeof CollapsibleOpenKey)["__value"]>(CollapsibleOpenKey)
    : refObject(() => closed);
  const contentId = getContext<(typeof CollapsibleContentIdKey)["__value"] | undefined>(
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

<span
  class={["cursor-pointer", className]}
  data-collapsible-trigger="true"
  data-state={open.value ? "open" : "closed"}
  role="button"
  tabindex="0"
  aria-expanded={open.value ? "true" : "false"}
  aria-controls={contentId}
  onkeydown={(event) => {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
    if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
    onkeydown?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</span>
