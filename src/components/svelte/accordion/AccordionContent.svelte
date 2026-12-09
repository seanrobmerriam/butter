<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem.svelte";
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
  const isOpen = hasContext(AccordionItemOpenKey)
    ? getContext<(typeof AccordionItemOpenKey)["__value"]>(AccordionItemOpenKey)
    : refObject(() => closed);
  const item = getContext<(typeof AccordionItemInfoKey)["__value"] | undefined>(
    AccordionItemInfoKey,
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
  id={item?.contentId}
  role="region"
  aria-labelledby={item?.triggerId}
  data-accordion-content="true"
  data-state={isOpen.value ? "open" : "closed"}
  inert={!isOpen.value}
  class={["grid text-sm transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none", isOpen.value ? "grid-rows-[1fr]" : "grid-rows-[0fr]", className]}
  {style}
  bind:this={ref}
  {...attributes}
>
  <div class="overflow-hidden">
    <div class="pb-4 pt-0">{@render children?.()}</div>
  </div>
</div>
