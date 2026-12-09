<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownPart, ownTarget } from "../lib/dom";
  import { focusFirstItem } from "../lib/menu";

  const scope = "[data-menu-sub]";

  export const DropdownMenuSubOpenKey = Symbol("astroaccess.dropdown-menu.sub-open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const DropdownMenuSubContentIdKey = Symbol(
    "astroaccess.dropdown-menu.sub-content-id",
  ) as symbol & { readonly __value: string };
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
    onmouseenter,
    onmouseleave,
    onclick,
    onkeydown,
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let open = $state(false);
  let byKey = $state(false);
  let timer = $state.raw<ReturnType<typeof setTimeout> | null>(null);
  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const isOpen = $derived(open);

  setContext(
    DropdownMenuSubOpenKey,
    refObject(() => isOpen),
  );

  setContext(DropdownMenuSubContentIdKey, `${id}-content`);

  let previousOpen = untrack(() => open);
  $effect(() => {
    const value = open;
    if (Object.is(value, previousOpen)) return;
    previousOpen = value;
    untrack(() => {
      if (value && byKey) focusFirstItem(ownPart(root, "[data-menu-sub-content]", scope));
    });
  });

  function clearTimer() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  }

  function show() {
    clearTimer();
    byKey = false;
    open = true;
  }

  function hide() {
    clearTimer();
    timer = setTimeout(() => {
      open = false;
    }, 100);
  }

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-menu-sub-trigger]", scope)) {
      byKey = event.detail === 0;
      open = true;
    }
  }

  function onKeydown(event: KeyboardEvent) {
    const self = event.currentTarget;
    if (
      event.key === "ArrowRight" &&
      ownTarget(event.target, self, "[data-menu-sub-trigger]", scope)
    ) {
      byKey = true;
      open = true;
    } else if (
      (event.key === "ArrowLeft" || event.key === "Escape") &&
      ownTarget(event.target, self, "[data-menu-sub-content]", scope)
    ) {
      open = false;
      ownPart(root, "[data-menu-sub-trigger]", scope)?.focus();
    }
  }

  onMount(() => () => {
    clearTimer();
  });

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
  data-menu-sub="true"
  data-state={isOpen ? "open" : "closed"}
  onmouseenter={(event) => {
    show();
    onmouseenter?.(event);
  }}
  onmouseleave={(event) => {
    hide();
    onmouseleave?.(event);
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
