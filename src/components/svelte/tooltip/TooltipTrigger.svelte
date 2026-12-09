<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { TooltipContentIdKey } from "./Tooltip.svelte";
  import { type Snippet, getContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["span"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["span"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const contentId = getContext<(typeof TooltipContentIdKey)["__value"] | undefined>(
    TooltipContentIdKey,
  );
</script>

<span
  class={["cursor-default", className]}
  data-tooltip-trigger="true"
  tabindex="0"
  aria-describedby={contentId}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</span>
