<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export const MenubarMenuIdKey = Symbol("astroaccess.menubar.menu-id") as symbol & {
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

  setContext(MenubarMenuIdKey, id);
</script>

<div
  class={["relative", className]}
  data-menubar-menu="true"
  data-menu-id={id}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
