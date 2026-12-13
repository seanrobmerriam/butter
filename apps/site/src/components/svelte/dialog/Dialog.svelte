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

  export interface DialogIds {
    content: string;
    title: string;
    description: string;
  }

  const scope = "[data-dialog]";

  export const DialogOpenKey = Symbol("astroaccess.dialog.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const DialogIdsKey = Symbol("astroaccess.dialog.ids") as symbol & {
    readonly __value: DialogIds;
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
  let returnFocus = $state.raw<HTMLElement | null>(null);
  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const isOpen = $derived(open);

  setContext(
    DialogOpenKey,
    refObject(() => isOpen),
  );

  setContext(DialogIdsKey, {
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
        focusFirst(ownPart(root, "[data-dialog-content]", scope));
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
    if (ownTarget(target, self, "[data-dialog-trigger]", scope)) open = true;
    else if (
      ownTarget(target, self, "[data-dialog-close]", scope) ||
      ownTarget(target, self, "[data-dialog-overlay]", scope)
    )
      open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      open &&
      inOwnModal(event.target, ownPart(root, "[data-dialog-content]", scope))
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
  data-dialog="true"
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
