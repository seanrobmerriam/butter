<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { type FloatingAlign, floatingClasses } from "../lib/floating";

  export interface HoverCardContentProps {
    align?: FloatingAlign;
    side?: "top" | "bottom";
    /** Pixels between the trigger and the card. */
    sideOffset?: number;
  }
</script>

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import { HoverCardContentIdKey, HoverCardOpenKey } from "./HoverCard.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "align" | "side" | "sideOffset" | "children" | "class" | "style" | "ref"
  > &
    HoverCardContentProps & {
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
  const open = hasContext(HoverCardOpenKey)
    ? getContext<(typeof HoverCardOpenKey)["__value"]>(HoverCardOpenKey)
    : refObject(() => closed);
  const id = getContext<(typeof HoverCardContentIdKey)["__value"] | undefined>(
    HoverCardContentIdKey,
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
  class={["z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none", floatingClasses(side, align), open.value ? null : "hidden", className]}
  data-hover-card-content="true"
  data-side={side}
  data-align={align}
  data-state={open.value ? "open" : "closed"}
  style={mergeStyle({ margin: `${sideOffset}px 0` }, style)}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
