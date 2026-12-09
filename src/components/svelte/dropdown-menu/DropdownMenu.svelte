<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownPart, ownTarget } from "../lib/dom";
  import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";

  export interface DropdownMenuProps {
    /** When true, selecting an item does not close the menu (e.g. color pickers). */
    keepOpen?: boolean;
  }

  const scope = "[data-dropdown]";

  export const DropdownMenuOpenKey = Symbol("astroaccess.dropdown-menu.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const DropdownMenuContentIdKey = Symbol(
    "astroaccess.dropdown-menu.content-id",
  ) as symbol & { readonly __value: string };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "keepOpen" | "open" | "children" | "class" | "style" | "ref"
  > &
    DropdownMenuProps & {
      open?: boolean;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    keepOpen = false,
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
    DropdownMenuOpenKey,
    refObject(() => isOpen),
  );

  setContext(DropdownMenuContentIdKey, `${id}-content`);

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
    if (open && target instanceof Node && !root?.contains(target)) open = false;
  }

  onMount(() => {
    document.addEventListener("click", onDocumentClick);
  });

  onMount(() => () => {
    document.removeEventListener("click", onDocumentClick);
  });

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-menu-trigger]", scope)) open = !open;
    else if (!keepOpen && closesMenu(event.target, root)) open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (!open) return;
    if (event.key === "Escape" && !inSubmenu(event.target, root)) {
      open = false;
      ownPart(root, "[data-menu-trigger]", scope)?.focus();
    } else if (event.key === "Tab") {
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
  class={["relative inline-block text-left", className]}
  data-dropdown="true"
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
