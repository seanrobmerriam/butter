<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { type FloatingAlign, type FloatingSide, floatingClasses } from "../lib/floating";

  export interface PopoverContentProps {
    align?: FloatingAlign;
    side?: FloatingSide;
    /** Pixels between the trigger and the content. */
    sideOffset?: number;
  }
</script>

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import { PopoverContentIdKey, PopoverOpenKey } from "./Popover.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "align" | "side" | "sideOffset" | "children" | "class" | "style" | "ref"
  > &
    PopoverContentProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    align = "center",
    side = "bottom",
    sideOffset = 4,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(PopoverOpenKey)
    ? getContext<(typeof PopoverOpenKey)["__value"]>(PopoverOpenKey)
    : refObject(() => closed);
  const id = getContext<(typeof PopoverContentIdKey)["__value"] | undefined>(PopoverContentIdKey);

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
  class={["z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none", floatingClasses(side, align), open.value ? null : "hidden", className]}
  data-popover-content="true"
  data-side={side}
  data-align={align}
  data-state={open.value ? "open" : "closed"}
  role="dialog"
  aria-modal="false"
  style={mergeStyle({ margin: `${sideOffset}px` }, style)}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
