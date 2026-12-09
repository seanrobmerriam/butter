<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownPart, ownTarget } from "../lib/dom";
  import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";

  export interface ContextMenuPosition {
    x: number;
    y: number;
  }

  const scope = "[data-context-menu]";

  export const ContextMenuOpenKey = Symbol("astroaccess.context-menu.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const ContextMenuPositionKey = Symbol("astroaccess.context-menu.position") as symbol & {
    readonly __value: { readonly value: ContextMenuPosition };
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let {
    children,
    class: className,
    style,
    ref = $bindable(null),
    oncontextmenu,
    onclick,
    onkeydown,
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let open = $state(false);
  let position = $state.raw<ContextMenuPosition>({ x: 0, y: 0 });
  const isOpen = $derived(open);
  const at = $derived(position);

  setContext(
    ContextMenuOpenKey,
    refObject(() => isOpen),
  );

  setContext(
    ContextMenuPositionKey,
    refObject(() => at),
  );

  let previousOpen = untrack(() => open);
  $effect(() => {
    const value = open;
    if (Object.is(value, previousOpen)) return;
    previousOpen = value;
    untrack(() => {
      if (value) focusFirstItem(ownPart(root, "[data-menu-content]", scope));
    });
  });

  function onDocumentClick(event: MouseEvent) {
    const target = event.target;
    if (
      open &&
      target instanceof Node &&
      !ownPart(root, "[data-menu-content]", scope)?.contains(target)
    ) {
      open = false;
    }
  }

  onMount(() => {
    document.addEventListener("click", onDocumentClick);
  });

  onMount(() => () => {
    document.removeEventListener("click", onDocumentClick);
  });

  function onContextmenu(event: MouseEvent) {
    if (!ownTarget(event.target, event.currentTarget, "[data-context-menu-trigger]", scope)) return;
    position = { x: event.clientX, y: event.clientY };
    open = true;
  }

  function onClick(event: MouseEvent) {
    if (closesMenu(event.target, root)) open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (!open) return;
    if ((event.key === "Escape" && !inSubmenu(event.target, root)) || event.key === "Tab")
      open = false;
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
  class={["relative", className]}
  data-context-menu="true"
  data-state={isOpen ? "open" : "closed"}
  oncontextmenu={(event) => {
    onContextmenu(event);
    oncontextmenu?.(event);
  }}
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
