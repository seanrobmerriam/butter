<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface AccordionItemProps {
    value: string;
  }

  export interface AccordionItemInfo {
    value: string;
    triggerId: string;
    contentId: string;
  }

  export const AccordionItemOpenKey = Symbol("astroaccess.accordion-item.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const AccordionItemInfoKey = Symbol("astroaccess.accordion-item.info") as symbol & {
    readonly __value: AccordionItemInfo;
  };
</script>

<script lang="ts">
  import { AccordionOpenKey } from "./Accordion.svelte";
  import { type Snippet, getContext, hasContext, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "value" | "children" | "class" | "style" | "ref"> &
    AccordionItemProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    value,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const none = $derived.by((): string[] => []);
  const open = hasContext(AccordionOpenKey)
    ? getContext<(typeof AccordionOpenKey)["__value"]>(AccordionOpenKey)
    : refObject(() => none);
  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const isOpen = $derived(open.value.includes(value));

  setContext(
    AccordionItemOpenKey,
    refObject(() => isOpen),
  );

  setContext(
    AccordionItemInfoKey,
    untrack(() => ({ value, triggerId: `${id}-trigger`, contentId: `${id}-content` })),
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
  class={["border-b", className]}
  data-accordion-item="true"
  data-value={value}
  data-state={isOpen ? "open" : "closed"}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
