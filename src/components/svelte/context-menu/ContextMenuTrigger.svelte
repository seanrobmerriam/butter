<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import type { Snippet } from "svelte";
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
    oncontextmenu,
    ...attributes
  }: Props = $props();
</script>

<div
  role="presentation"
  data-context-menu-trigger="true"
  oncontextmenu={(event) => {
    event.preventDefault();
    oncontextmenu?.(event);
  }}
  class={className}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
