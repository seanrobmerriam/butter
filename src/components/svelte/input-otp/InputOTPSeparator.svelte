<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { CircleIcon } from "../icon/icons";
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
  class={["flex items-center justify-center text-muted-foreground", className]}
  role="separator"
  aria-orientation="vertical"
  data-otp-separator="true"
  {style}
  bind:this={ref}
  {...attributes}
>
  {#if children}{@render children()}{:else}<HugeIcon icon={CircleIcon} class="size-4" />{/if}
</div>
