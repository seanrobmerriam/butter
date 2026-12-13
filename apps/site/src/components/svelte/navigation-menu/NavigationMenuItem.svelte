<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export const NavigationMenuItemIdKey = Symbol("astroaccess.navigation-menu.item-id") as symbol & {
    readonly __value: string;
  };
</script>

<script lang="ts">
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const uid = $props.id();
  const id = `uf-id-${uid}-0`;

  setContext(NavigationMenuItemIdKey, id);
</script>

<div
  class={["relative", className]}
  data-navigation-menu-item="true"
  data-item-id={id}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
