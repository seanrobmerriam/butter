<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { clickTarget } from "../lib/dom";
  import { PopoverContentIdKey, PopoverOpenKey } from "./Popover.svelte";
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
  const open = hasContext(PopoverOpenKey)
    ? getContext<(typeof PopoverOpenKey)["__value"]>(PopoverOpenKey)
    : refObject(() => closed);
  const contentId = getContext<(typeof PopoverContentIdKey)["__value"] | undefined>(
    PopoverContentIdKey,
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
  class={["inline-block cursor-pointer", className]}
  data-popover-trigger="true"
  role="button"
  tabindex="0"
  aria-haspopup="dialog"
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
