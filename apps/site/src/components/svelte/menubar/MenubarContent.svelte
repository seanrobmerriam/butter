<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { moveMenuFocus } from "../lib/menu";

  export type MenubarContentAlign = "start" | "center" | "end";

  export interface MenubarContentProps {
    align?: MenubarContentAlign;
    /** Pixels between the trigger and the menu. */
    sideOffset?: number;
    /** `mega` is a wide panel of MenubarMegaItems. */
    variant?: "default" | "mega";
  }

  const alignClasses: Record<MenubarContentAlign, string> = {
    start: "left-0",
    center: "left-1/2 -translate-x-1/2",
    end: "right-0",
  };
</script>

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import { MenubarActiveKey } from "./Menubar.svelte";
  import { MenubarMenuIdKey } from "./MenubarMenu.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "align" | "sideOffset" | "variant" | "children" | "class" | "style" | "ref"
  > &
    MenubarContentProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    align = "start",
    sideOffset = 4,
    variant = "default",
    children,
    class: className,
    style,
    ref = $bindable(null),
    onkeydown,
    ...attributes
  }: Props = $props();

  const none = $derived.by((): string | null => null);
  const active = hasContext(MenubarActiveKey)
    ? getContext<(typeof MenubarActiveKey)["__value"]>(MenubarActiveKey)
    : refObject(() => none);
  const menu = hasContext(MenubarMenuIdKey)
    ? getContext<(typeof MenubarMenuIdKey)["__value"]>(MenubarMenuIdKey)
    : "";
  const open = $derived(active.value !== null && active.value === menu);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  id={`${menu}-content`}
  role="menu"
  tabindex="-1"
  class={["absolute top-full z-50 overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md", variant === "mega" ? "min-w-[18rem]" : "min-w-48", alignClasses[align], open ? null : "hidden", className]}
  data-menu-content="true"
  data-menu-id={menu}
  data-menubar-variant={variant}
  data-state={open ? "open" : "closed"}
  onkeydown={(event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") event.preventDefault();
    moveMenuFocus(event.currentTarget, event.key, event.target);
    onkeydown?.(event);
  }}
  style={mergeStyle({ "margin-top": `${sideOffset}px` }, style)}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
