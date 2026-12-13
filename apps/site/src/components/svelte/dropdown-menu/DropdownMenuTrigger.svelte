<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { clickTarget } from "../lib/dom";
  import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu.svelte";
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
  const open = hasContext(DropdownMenuOpenKey)
    ? getContext<(typeof DropdownMenuOpenKey)["__value"]>(DropdownMenuOpenKey)
    : refObject(() => closed);
  const contentId = getContext<(typeof DropdownMenuContentIdKey)["__value"] | undefined>(
    DropdownMenuContentIdKey,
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
  role="button"
  tabindex="0"
  class={["inline-flex cursor-pointer", className]}
  data-menu-trigger="true"
  data-state={open.value ? "open" : "closed"}
  aria-haspopup="menu"
  aria-expanded={open.value ? "true" : "false"}
  aria-controls={contentId}
  onkeydown={(event) => {
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") event.preventDefault();
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") clickTarget(event.currentTarget);
    onkeydown?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</span>
