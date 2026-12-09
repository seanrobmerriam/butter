<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownTarget } from "../lib/dom";

  const scope = "[data-collapsible]";

  export const CollapsibleOpenKey = Symbol("astroaccess.collapsible.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const CollapsibleContentIdKey = Symbol("astroaccess.collapsible.content-id") as symbol & {
    readonly __value: string;
  };
</script>

<script lang="ts">
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "open" | "children" | "class" | "style" | "ref"> & {
    open?: boolean;
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let {
    open = $bindable(false),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();

  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const isOpen = $derived(open);

  setContext(
    CollapsibleOpenKey,
    refObject(() => isOpen),
  );

  setContext(CollapsibleContentIdKey, `${id}-content`);

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-collapsible-trigger]", scope))
      open = !open;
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
  role="presentation"
  class={["w-full", className]}
  data-collapsible="true"
  data-state={isOpen ? "open" : "closed"}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
