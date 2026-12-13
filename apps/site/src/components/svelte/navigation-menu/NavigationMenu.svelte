<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownTarget } from "../lib/dom";
  import { contentLinks, itemTrigger, leftItem } from "./nav";

  const scope = "[data-navigation-menu]";
  const CLOSE_DELAY = 150;

  export const NavigationMenuActiveKey = Symbol("astroaccess.navigation-menu.active") as symbol & {
    readonly __value: { readonly value: string | null };
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["nav"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["nav"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  let root: HTMLElement | null = null;
  let active = $state<string | null>(null);
  let timer = $state.raw<ReturnType<typeof setTimeout> | null>(null);
  const current = $derived(active);

  setContext(
    NavigationMenuActiveKey,
    refObject(() => current),
  );

  function cancelClose() {
    clearTimeout(timer ?? undefined);
    timer = null;
  }

  function scheduleClose() {
    cancelClose();
    timer = setTimeout(() => {
      active = null;
    }, CLOSE_DELAY);
  }

  function itemOf(target: EventTarget | null, self: EventTarget | null): string | null {
    return ownTarget(target, self, "[data-navigation-menu-item]", scope)?.dataset["itemId"] ?? null;
  }

  function onDocumentClick(event: MouseEvent) {
    const target = event.target;
    if (active !== null && target instanceof Node && !root?.contains(target)) active = null;
  }

  onMount(() => {
    document.addEventListener("click", onDocumentClick);
  });

  onMount(() => () => {
    document.removeEventListener("click", onDocumentClick);
    cancelClose();
  });

  function onClick(event: MouseEvent) {
    const self = event.currentTarget;
    if (!ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)) return;
    const item = itemOf(event.target, self);
    cancelClose();
    // Hovering or tapping opens the panel before its click arrives, so only a keyboard click (detail 0) closes it.
    active = event.detail === 0 && active === item ? null : item;
  }

  function onOver(target: EventTarget | null, self: EventTarget | null) {
    const item = itemOf(target, self);
    cancelClose();
    if (item !== null && itemTrigger(root, item)) active = item;
  }

  function onFocusout(next: EventTarget | null) {
    if (leftItem(root, active, next)) scheduleClose();
  }

  function onKeydown(event: KeyboardEvent) {
    const self = event.currentTarget;
    const item = itemOf(event.target, self);
    if (event.key === "Escape" && active !== null) {
      const open = active;
      active = null;
      itemTrigger(root, open)?.focus();
    } else if (
      event.key === "ArrowDown" &&
      item !== null &&
      ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)
    ) {
      active = item;
      setTimeout(() => contentLinks(root, item)[0]?.focus());
    } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && item !== null) {
      const links = contentLinks(root, item);
      const index = links.findIndex((link) => link === event.target);
      if (index === -1) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      links[(index + step + links.length) % links.length]?.focus();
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

<nav
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  class={["relative z-10 flex max-w-max flex-1 items-center justify-center", className]}
  data-navigation-menu="true"
  {style}
  {...attributes}
>
  <div
    role="presentation"
    class="contents"
    onclick={(event) => onClick(event)}
    onmouseover={(event) => onOver(event.target, event.currentTarget)}
    onfocusin={() => cancelClose()}
    onmouseleave={() => scheduleClose()}
    onfocusout={(event) => onFocusout(event.relatedTarget)}
    onkeydown={(event) => {
    	if (event.key === "ArrowDown" || event.key === "ArrowUp") event.preventDefault();
    	onKeydown(event);
    }}
  >{@render children?.()}</div>
</nav>
