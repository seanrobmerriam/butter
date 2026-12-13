<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import {
    activeElement,
    focusFirst,
    inOwnModal,
    lockScroll,
    ownPart,
    ownTarget,
    unlockScroll,
  } from "../lib/dom";

  export interface SheetIds {
    content: string;
    title: string;
    description: string;
  }

  export interface SheetProps {
    /** Milliseconds the panel takes to slide in and out. */
    duration?: number;
  }

  const scope = "[data-sheet]";

  export const SheetOpenKey = Symbol("astroaccess.sheet.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const SheetIdsKey = Symbol("astroaccess.sheet.ids") as symbol & {
    readonly __value: SheetIds;
  };
  export const SheetDurationKey = Symbol("astroaccess.sheet.duration") as symbol & {
    readonly __value: { readonly value: number };
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "duration" | "open" | "children" | "class" | "style" | "ref"
  > &
    SheetProps & {
      open?: boolean;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    duration = 500,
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
  let returnFocus = $state.raw<HTMLElement | null>(null);
  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const isOpen = $derived(open);
  const slideDuration = $derived(duration);

  setContext(
    SheetOpenKey,
    refObject(() => isOpen),
  );

  setContext(
    SheetDurationKey,
    refObject(() => slideDuration),
  );

  setContext(SheetIdsKey, {
    content: `${id}-content`,
    title: `${id}-title`,
    description: `${id}-description`,
  });

  let previousOpen = untrack(() => open);
  $effect(() => {
    const value = open;
    if (Object.is(value, previousOpen)) return;
    previousOpen = value;
    untrack(() => {
      if (value) {
        returnFocus = activeElement();
        lockScroll();
        focusFirst(ownPart(root, "[data-sheet-content]", scope));
      } else {
        unlockScroll();
        returnFocus?.focus();
        returnFocus = null;
      }
    });
  });

  onMount(() => () => {
    if (open) unlockScroll();
  });

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-sheet-trigger]", scope)) open = true;
    else if (
      ownTarget(target, self, "[data-sheet-close]", scope) ||
      ownTarget(target, self, "[data-sheet-overlay]", scope)
    )
      open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      open &&
      inOwnModal(event.target, ownPart(root, "[data-sheet-content]", scope))
    ) {
      open = false;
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
  data-sheet="true"
  data-state={isOpen ? "open" : "closed"}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  onkeydown={(event) => {
    onKeydown(event);
    onkeydown?.(event);
  }}
  class={className}
  {style}
  {...attributes}
>{@render children?.()}</div>
