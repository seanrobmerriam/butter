<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownTarget } from "../lib/dom";
  import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
  import { adjacentMenu, menuContent, menuTrigger, stepMegaItem, within } from "./menubar-nav";

  const scope = "[data-menubar]";

  export const MenubarActiveKey = Symbol("astroaccess.menubar.active") as symbol & {
    readonly __value: { readonly value: string | null };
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
    onclick,
    onmouseover,
    onfocusin,
    onkeydown,
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let active = $state<string | null>(null);
  const current = $derived(active);

  setContext(
    MenubarActiveKey,
    refObject(() => current),
  );

  let previousActive = untrack(() => active);
  $effect(() => {
    const menu = active;
    if (Object.is(menu, previousActive)) return;
    previousActive = menu;
    untrack(() => {
      if (menu !== null) focusFirstItem(menuContent(root, menu));
    });
  });

  function onDocumentClick(event: MouseEvent) {
    const target = event.target;
    if (active !== null && target instanceof Node && !root?.contains(target)) active = null;
  }

  onMount(() => {
    document.addEventListener("click", onDocumentClick);
  });

  onMount(() => () => {
    document.removeEventListener("click", onDocumentClick);
  });

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-menubar-trigger]", scope);
    const menu = trigger?.dataset["menuId"];
    if (menu !== undefined) active = active === menu ? null : menu;
    else if (closesMenu(event.target, root)) active = null;
  }

  function follow(target: EventTarget | null, self: EventTarget | null) {
    const menu = ownTarget(target, self, "[data-menubar-trigger]", scope)?.dataset["menuId"];
    if (active !== null && menu !== undefined && menu !== active) active = menu;
  }

  function onKeydown(event: KeyboardEvent) {
    const target = event.target;
    if (event.key === "Escape" && active !== null && !inSubmenu(target, root)) {
      const menu = active;
      active = null;
      menuTrigger(root, menu)?.focus();
      return;
    }
    if (event.key === "Tab") {
      active = null;
      return;
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowDown")
      return;
    // Submenus handle their own arrows.
    if (inSubmenu(target, root) || within(target, "[data-menu-sub-trigger]")) return;
    const trigger = ownTarget(target, event.currentTarget, "[data-menubar-trigger]", scope);
    if (event.key === "ArrowDown") {
      const menu = trigger?.dataset["menuId"];
      if (menu !== undefined) active = menu;
      return;
    }
    if (within(target, "[data-menu-mega-item]")) {
      stepMegaItem(target, event.key === "ArrowRight" ? 1 : -1);
      return;
    }
    const from = trigger?.dataset["menuId"] ?? active;
    if (from === null || from === undefined) return;
    const next = adjacentMenu(root, from, event.key === "ArrowRight" ? 1 : -1);
    if (next === null) return;
    if (trigger && active === null) menuTrigger(root, next)?.focus();
    else active = next;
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
  role="menubar"
  tabindex="-1"
  class={["flex h-9 items-center gap-1 rounded-md border bg-background p-1", className]}
  data-menubar="true"
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  onmouseover={(event) => {
    follow(event.target, event.currentTarget);
    onmouseover?.(event);
  }}
  onfocusin={(event) => {
    follow(event.target, event.currentTarget);
    onfocusin?.(event);
  }}
  onkeydown={(event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowDown") event.preventDefault();
    onKeydown(event);
    onkeydown?.(event);
  }}
  {style}
  {...attributes}
>{@render children?.()}</div>
