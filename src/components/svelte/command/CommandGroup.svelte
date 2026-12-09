<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface CommandGroupProps {
    heading?: string;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "heading" | "children" | "class" | "style" | "ref"> &
    CommandGroupProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    heading,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["overflow-hidden p-1 text-foreground [&:not(:has([data-command-item]:not(.hidden)))]:hidden", className]}
  data-command-group="true"
  role="group"
  aria-label={heading}
  {style}
  bind:this={ref}
  {...attributes}
>{#if heading}<div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">{heading}</div>{/if}{@render children?.()}</div>
