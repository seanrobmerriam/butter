<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { Cancel01Icon } from "../icon/icons";
  import { focusEdge } from "../lib/dom";
  import { DialogIdsKey, DialogOpenKey } from "./Dialog.svelte";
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
  const open = hasContext(DialogOpenKey)
    ? getContext<(typeof DialogOpenKey)["__value"]>(DialogOpenKey)
    : refObject(() => closed);
  const ids = getContext<(typeof DialogIdsKey)["__value"] | undefined>(DialogIdsKey);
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
  role="dialog"
  aria-modal="true"
  aria-labelledby={ids?.title}
  aria-describedby={ids?.description}
  tabindex="-1"
  data-dialog-content="true"
  data-state={open.value ? "open" : "closed"}
  class={["fixed left-[50%] top-[50%] z-50 w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg focus:outline-none", open.value ? "grid" : "hidden", className]}
  {style}
  {...attributes}
>
  <span
    tabindex="0"
    aria-hidden="true"
    data-focus-guard="true"
    onfocus={() => wrapTo("last")}
  ></span>{@render children?.()}<button
    type="button"
    data-dialog-close="true"
    class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
  ><HugeIcon icon={Cancel01Icon} size={16} /><span class="sr-only">Close</span></button
  ><span
    tabindex="0"
    aria-hidden="true"
    data-focus-guard="true"
    onfocus={() => wrapTo("first")}
  ></span>
</div>
