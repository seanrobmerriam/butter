<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type NavigationMenuContentAlign = "start" | "center" | "end";

  export interface NavigationMenuContentProps {
    align?: NavigationMenuContentAlign;
  }

  const alignClasses: Record<NavigationMenuContentAlign, string> = {
    start: "left-0",
    center: "left-1/2 -translate-x-1/2",
    end: "right-0",
  };
</script>

<script lang="ts">
  import { NavigationMenuActiveKey } from "./NavigationMenu.svelte";
  import { NavigationMenuItemIdKey } from "./NavigationMenuItem.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "align" | "children" | "class" | "style" | "ref"> &
    NavigationMenuContentProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    align = "start",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const none = $derived.by((): string | null => null);
  const active = hasContext(NavigationMenuActiveKey)
    ? getContext<(typeof NavigationMenuActiveKey)["__value"]>(NavigationMenuActiveKey)
    : refObject(() => none);
  const item = hasContext(NavigationMenuItemIdKey)
    ? getContext<(typeof NavigationMenuItemIdKey)["__value"]>(NavigationMenuItemIdKey)
    : "";
  const open = $derived(active.value !== null && active.value === item);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  id={`${item}-content`}
  class={["absolute top-full z-50 mt-1.5 w-max rounded-md border bg-popover p-2 text-popover-foreground shadow-md", alignClasses[align], open ? null : "hidden", className]}
  data-navigation-menu-content="true"
  data-state={open ? "open" : "closed"}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
