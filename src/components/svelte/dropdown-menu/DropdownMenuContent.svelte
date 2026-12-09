<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { type FloatingAlign, floatingClasses } from "../lib/floating";
  import { moveMenuFocus } from "../lib/menu";
  import { contentBase } from "../lib/menu-styles";

  export interface DropdownMenuContentProps {
    align?: FloatingAlign;
    side?: "bottom" | "left" | "right";
  }
</script>

<script lang="ts">
  import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "align" | "side" | "children" | "class" | "style" | "ref"
  > &
    DropdownMenuContentProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    align = "end",
    side = "bottom",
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
  const id = getContext<(typeof DropdownMenuContentIdKey)["__value"] | undefined>(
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

<div
  {id}
  role="menu"
  tabindex="-1"
  class={[contentBase, floatingClasses(side, align), "m-1", open.value ? null : "hidden", className]}
  data-menu-content="true"
  data-side={side}
  data-align={align}
  data-state={open.value ? "open" : "closed"}
  onkeydown={(event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") event.preventDefault();
    moveMenuFocus(event.currentTarget, event.key, event.target);
    onkeydown?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
