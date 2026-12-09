<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { NavigationMenuActiveKey } from "./NavigationMenu.svelte";
  import { NavigationMenuItemIdKey } from "./NavigationMenuItem.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<HTMLButtonAttributes, "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["button"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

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

<button
  type="button"
  class={["group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground", className]}
  data-navigation-menu-trigger="true"
  data-state={open ? "open" : "closed"}
  aria-expanded={open ? "true" : "false"}
  aria-controls={`${item}-content`}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}<svg
  class="size-3 transition-transform duration-200 group-data-[state=open]:rotate-180"
  aria-hidden="true"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
><path d="m6 9 6 6 6-6" /></svg></button>
