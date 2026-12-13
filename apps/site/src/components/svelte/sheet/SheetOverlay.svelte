<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import { SheetDurationKey, SheetOpenKey } from "./Sheet.svelte";
  import { getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(SheetOpenKey)
    ? getContext<(typeof SheetOpenKey)["__value"]>(SheetOpenKey)
    : refObject(() => closed);
  const standard = $derived(500);
  const duration = hasContext(SheetDurationKey)
    ? getContext<(typeof SheetDurationKey)["__value"]>(SheetDurationKey)
    : refObject(() => standard);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  class={["fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm", "transition-[opacity,display] transition-discrete motion-reduce:transition-none", open.value ? "opacity-100 starting:opacity-0" : "hidden opacity-0", className]}
  data-sheet-overlay="true"
  data-state={open.value ? "open" : "closed"}
  aria-hidden="true"
  style={mergeStyle({ "transition-duration": `${duration.value}ms` }, style)}
  bind:this={ref}
  {...attributes}
></div>
