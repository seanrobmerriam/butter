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

  export interface AlertDialogIds {
    content: string;
    title: string;
    description: string;
  }

  const scope = "[data-alert-dialog]";

  export const AlertDialogOpenKey = Symbol("astroaccess.alert-dialog.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const AlertDialogIdsKey = Symbol("astroaccess.alert-dialog.ids") as symbol & {
    readonly __value: AlertDialogIds;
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
    AlertDialogOpenKey,
    refObject(() => isOpen),
  );

  setContext(AlertDialogIdsKey, {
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
        focusFirst(ownPart(root, "[data-alert-dialog-content]", scope));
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
    if (ownTarget(target, self, "[data-alert-dialog-trigger]", scope)) open = true;
    else if (
      ownTarget(target, self, "[data-alert-dialog-action]", scope) ||
      ownTarget(target, self, "[data-alert-dialog-cancel]", scope)
    )
      open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      open &&
      inOwnModal(event.target, ownPart(root, "[data-alert-dialog-content]", scope))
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
  data-alert-dialog="true"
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
