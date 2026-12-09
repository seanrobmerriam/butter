<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { clickTarget } from "../lib/dom";
  import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["span"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["span"] | null;
  };

  let {
    children,
    class: className,
    style,
    ref = $bindable(null),
    onkeydown,
    ...attributes
  }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(AlertDialogOpenKey)
    ? getContext<(typeof AlertDialogOpenKey)["__value"]>(AlertDialogOpenKey)
    : refObject(() => closed);
  const ids = getContext<(typeof AlertDialogIdsKey)["__value"] | undefined>(AlertDialogIdsKey);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<span
  data-alert-dialog-trigger="true"
  class={["inline-block cursor-pointer", className]}
  role="button"
  tabindex="0"
  aria-haspopup="dialog"
  aria-expanded={open.value ? "true" : "false"}
  aria-controls={ids?.content}
  onkeydown={(event) => {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
    if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
    onkeydown?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</span>
