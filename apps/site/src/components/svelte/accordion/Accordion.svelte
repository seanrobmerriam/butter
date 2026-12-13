<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownTarget } from "../lib/dom";

  export type AccordionType = "single" | "multiple";

  export interface AccordionProps {
    /** `single` keeps at most one item open; `multiple` lets any number be open. */
    type?: AccordionType;
    /** The items open at first, when `v-model:value` isn't bound. */
    defaultValue?: string[];
  }

  export const AccordionOpenKey = Symbol("astroaccess.accordion.open") as symbol & {
    readonly __value: { readonly value: string[] };
  };
</script>

<script lang="ts">
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "type" | "defaultValue" | "value" | "children" | "class" | "style" | "ref"
  > &
    AccordionProps & {
      value?: string[];
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    type = "single",
    defaultValue = [],
    value = $bindable(),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();

  const open = $derived(value ?? defaultValue);

  setContext(
    AccordionOpenKey,
    refObject(() => open),
  );

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(
      event.target,
      event.currentTarget,
      "[data-accordion-trigger]",
      "[data-accordion]",
    );
    const item = trigger?.dataset["value"];
    if (item === undefined) return;
    const current = open;
    if (current.includes(item)) value = current.filter((v) => v !== item);
    else value = type === "single" ? [item] : [...current, item];
  }

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  role="presentation"
  class={["w-full", className]}
  data-accordion="true"
  data-type={type}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
