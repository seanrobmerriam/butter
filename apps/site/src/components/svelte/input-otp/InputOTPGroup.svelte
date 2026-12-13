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

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();
</script>

<div
  class={["flex items-center [&>[data-otp-slot-wrapper]:not(:first-child):not(:last-child)_[data-otp-slot]]:rounded-none [&>[data-otp-slot-wrapper]:first-child:not(:last-child)_[data-otp-slot]]:rounded-r-none [&>[data-otp-slot-wrapper]:last-child:not(:first-child)_[data-otp-slot]]:rounded-l-none [&>[data-otp-slot-wrapper]:not(:first-child)_[data-otp-slot]]:-ml-px", className]}
  data-otp-group="true"
  role="group"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
