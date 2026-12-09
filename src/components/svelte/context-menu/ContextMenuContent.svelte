<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import { moveMenuFocus } from "../lib/menu";
  import { contentBase } from "../lib/menu-styles";
  import {
    ContextMenuOpenKey,
    type ContextMenuPosition,
    ContextMenuPositionKey,
  } from "./ContextMenu.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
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
  const open = hasContext(ContextMenuOpenKey)
    ? getContext<(typeof ContextMenuOpenKey)["__value"]>(ContextMenuOpenKey)
    : refObject(() => closed);
  const origin = $derived.by((): ContextMenuPosition => ({ x: 0, y: 0 }));
  const position = hasContext(ContextMenuPositionKey)
    ? getContext<(typeof ContextMenuPositionKey)["__value"]>(ContextMenuPositionKey)
    : refObject(() => origin);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  role="menu"
  tabindex="-1"
  class={[contentBase, "fixed", open.value ? null : "hidden", className]}
  data-menu-content="true"
  data-state={open.value ? "open" : "closed"}
  onkeydown={(event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") event.preventDefault();
    moveMenuFocus(event.currentTarget, event.key, event.target);
    onkeydown?.(event);
  }}
  style={mergeStyle({ left: `${position.value.x}px`, top: `${position.value.y}px` }, style)}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
