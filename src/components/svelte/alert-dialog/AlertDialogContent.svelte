<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { focusEdge } from "../lib/dom";
  import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(AlertDialogOpenKey)
    ? getContext<(typeof AlertDialogOpenKey)["__value"]>(AlertDialogOpenKey)
    : refObject(() => closed);
  const ids = getContext<(typeof AlertDialogIdsKey)["__value"] | undefined>(AlertDialogIdsKey);
  let content: HTMLDivElement | null = null;

  function wrapTo(edge: "first" | "last") {
    focusEdge(content, edge);
  }

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  bind:this={() => content, (element) => {
    content = element;
    ref = element;
  }}
  id={ids?.content}
  role="alertdialog"
  aria-modal="true"
  aria-labelledby={ids?.title}
  aria-describedby={ids?.description}
  tabindex="-1"
  data-alert-dialog-content="true"
  data-state={open.value ? "open" : "closed"}
  class={["fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 border bg-background shadow-lg rounded-lg text-balance focus:outline-none", open.value ? "grid" : "hidden", className]}
  {style}
  {...attributes}
>
  <span
    tabindex="0"
    aria-hidden="true"
    data-focus-guard="true"
    onfocus={() => wrapTo("last")}
  ></span>{@render children?.()}<span
    tabindex="0"
    aria-hidden="true"
    data-focus-guard="true"
    onfocus={() => wrapTo("first")}
  ></span>
</div>
