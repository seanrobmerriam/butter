<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { DialogOpenKey } from "./Dialog.svelte";
  import { getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(DialogOpenKey)
    ? getContext<(typeof DialogOpenKey)["__value"]>(DialogOpenKey)
    : refObject(() => closed);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  class={["fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm transition-opacity", open.value ? null : "hidden", className]}
  data-dialog-overlay="true"
  data-state={open.value ? "open" : "closed"}
  aria-hidden="true"
  {style}
  bind:this={ref}
  {...attributes}
></div>
