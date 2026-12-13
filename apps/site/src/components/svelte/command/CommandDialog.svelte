<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import {
    activeElement,
    cancelDefault,
    focusFirst,
    inOwnModal,
    isHotkey,
    lockScroll,
    ownPart,
    ownTarget,
    unlockScroll,
  } from "../lib/dom";

  export interface CommandDialogIds {
    content: string;
    title: string;
    description: string;
  }

  export interface CommandDialogProps {
    /** Cmd/Ctrl + this key toggles the dialog from anywhere in the page; "" turns it off. */
    hotkey?: string;
  }

  const scope = "[data-command-dialog]";

  export const CommandDialogOpenKey = Symbol("astroaccess.command-dialog.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const CommandDialogIdsKey = Symbol("astroaccess.command-dialog.ids") as symbol & {
    readonly __value: CommandDialogIds;
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "hotkey" | "open" | "children" | "class" | "style" | "ref"
  > &
    CommandDialogProps & {
      open?: boolean;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    hotkey = "k",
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
    CommandDialogOpenKey,
    refObject(() => isOpen),
  );

  setContext(CommandDialogIdsKey, {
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
        focusFirst(ownPart(root, "[data-command-dialog-content]", scope));
      } else {
        unlockScroll();
        returnFocus?.focus();
        returnFocus = null;
      }
    });
  });

  function onHotkey(event: KeyboardEvent) {
    if (!isHotkey(event, hotkey)) return;
    cancelDefault(event);
    open = !open;
  }

  onMount(() => {
    document.addEventListener("keydown", onHotkey);
  });

  onMount(() => () => {
    document.removeEventListener("keydown", onHotkey);
    if (open) unlockScroll();
  });

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-command-dialog-trigger]", scope)) open = true;
    else if (
      ownTarget(target, self, "[data-command-dialog-close]", scope) ||
      ownTarget(target, self, "[data-command-dialog-overlay]", scope) ||
      ownTarget(target, self, "[data-command-item]:not([data-disabled='true'])", scope)
    )
      open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      open &&
      inOwnModal(event.target, ownPart(root, "[data-command-dialog-content]", scope))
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
  data-command-dialog="true"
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
