<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { MoreHorizontalIcon } from "../icon/icons";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["span"], "children" | "class" | "style" | "ref"> & {
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["span"] | null;
  };

  let { class: className, style, ref = $bindable(null), ...attributes }: Props = $props();
</script>

<span
  role="presentation"
  aria-hidden="true"
  class={["flex size-9 items-center justify-center", className]}
  {style}
  bind:this={ref}
  {...attributes}
>
  <HugeIcon icon={MoreHorizontalIcon} class="size-4" /><span class="sr-only">More</span>
</span>
