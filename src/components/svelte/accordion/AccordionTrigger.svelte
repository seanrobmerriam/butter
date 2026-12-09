<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { ArrowDown01Icon } from "../icon/icons";
  import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<HTMLButtonAttributes, "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["button"] | null;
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

<button
  type="button"
  id={item?.triggerId}
  aria-controls={item?.contentId}
  aria-expanded={isOpen.value ? "true" : "false"}
  data-accordion-trigger="true"
  data-value={item?.value}
  data-state={isOpen.value ? "open" : "closed"}
  class={["flex w-full flex-1 cursor-pointer items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180", className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}<HugeIcon
  icon={ArrowDown01Icon}
  size={16}
  class="shrink-0 transition-transform duration-200"
/></button>
