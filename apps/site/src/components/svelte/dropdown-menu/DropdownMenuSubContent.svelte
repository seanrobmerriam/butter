<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { moveMenuFocus } from "../lib/menu";
  import { subContentBase } from "../lib/menu-styles";
  import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub.svelte";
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
  const open = hasContext(DropdownMenuSubOpenKey)
    ? getContext<(typeof DropdownMenuSubOpenKey)["__value"]>(DropdownMenuSubOpenKey)
    : refObject(() => closed);
  const id = getContext<(typeof DropdownMenuSubContentIdKey)["__value"] | undefined>(
    DropdownMenuSubContentIdKey,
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
  data-menu-sub-content="true"
  data-state={open.value ? "open" : "closed"}
  class={[subContentBase, open.value ? null : "hidden", className]}
  onkeydown={(event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") event.preventDefault();
    moveMenuFocus(event.currentTarget, event.key, event.target);
    onkeydown?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
