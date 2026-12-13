<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { focusFirst, ownPart, ownTarget } from "../lib/dom";

  const scope = "[data-popover]";

  export const PopoverOpenKey = Symbol("astroaccess.popover.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const PopoverContentIdKey = Symbol("astroaccess.popover.content-id") as symbol & {
    readonly __value: string;
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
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
    onkeydown,
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const isOpen = $derived(open);

  setContext(
    PopoverOpenKey,
    refObject(() => isOpen),
  );

  setContext(PopoverContentIdKey, `${id}-content`);

  let previousOpen = untrack(() => open);
  $effect(() => {
    const value = open;
    if (Object.is(value, previousOpen)) return;
    previousOpen = value;
    untrack(() => {
      if (value) focusFirst(ownPart(root, "[data-popover-content]", scope));
    });
  });

  function onDocumentClick(event: MouseEvent) {
    const target = event.target;
    if (open && target instanceof Node && !root?.contains(target)) open = false;
  }

  onMount(() => {
    document.addEventListener("click", onDocumentClick);
  });

  onMount(() => () => {
    document.removeEventListener("click", onDocumentClick);
  });

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-popover-trigger]", scope)) open = !open;
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && open) {
      open = false;
      ownPart(root, "[data-popover-trigger]", scope)?.focus();
    }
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
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  role="presentation"
  class={["relative inline-block", className]}
  data-popover="true"
  data-state={isOpen ? "open" : "closed"}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  onkeydown={(event) => {
    onKeydown(event);
    onkeydown?.(event);
  }}
  {style}
  {...attributes}
>{@render children?.()}</div>
