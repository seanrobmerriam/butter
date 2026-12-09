<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { type FloatingSide, floatingClasses } from "../lib/floating";

  export interface TooltipContentProps {
    side?: FloatingSide;
  }
</script>

<script lang="ts">
  import { TooltipContentIdKey, TooltipOpenKey } from "./Tooltip.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "side" | "children" | "class" | "style" | "ref"> &
    TooltipContentProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    side = "top",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(TooltipOpenKey)
    ? getContext<(typeof TooltipOpenKey)["__value"]>(TooltipOpenKey)
    : refObject(() => closed);
  const id = getContext<(typeof TooltipContentIdKey)["__value"] | undefined>(TooltipContentIdKey);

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
  class={["z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md whitespace-nowrap m-1", floatingClasses(side, "center"), open.value ? null : "invisible", className]}
  data-tooltip-content="true"
  data-side={side}
  data-state={open.value ? "open" : "closed"}
  role="tooltip"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
