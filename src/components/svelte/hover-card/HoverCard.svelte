<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface HoverCardProps {
    /** Milliseconds the pointer or focus rests on the trigger before the card opens. */
    openDelay?: number;
    /** Milliseconds after the pointer or focus leaves before the card closes. */
    closeDelay?: number;
  }

  export const HoverCardOpenKey = Symbol("astroaccess.hover-card.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const HoverCardContentIdKey = Symbol("astroaccess.hover-card.content-id") as symbol & {
    readonly __value: string;
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "openDelay" | "closeDelay" | "children" | "class" | "style" | "ref"
  > &
    HoverCardProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    openDelay = 200,
    closeDelay = 300,
    children,
    class: className,
    style,
    ref = $bindable(null),
    onmouseenter,
    onmouseleave,
    onfocusin,
    onfocusout,
    onkeydown,
    ...attributes
  }: Props = $props();

  let open = $state(false);
  let timer = $state.raw<ReturnType<typeof setTimeout> | null>(null);
  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const isOpen = $derived(open);

  setContext(
    HoverCardOpenKey,
    refObject(() => isOpen),
  );

  setContext(HoverCardContentIdKey, `${id}-content`);

  function clearTimer() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  }

  function show() {
    clearTimer();
    timer = setTimeout(() => {
      open = true;
    }, openDelay);
  }

  function hide() {
    clearTimer();
    timer = setTimeout(() => {
      open = false;
    }, closeDelay);
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      clearTimer();
      open = false;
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
  role="presentation"
  class={["relative inline-block", className]}
  data-hover-card="true"
  data-state={isOpen ? "open" : "closed"}
  onmouseenter={(event) => {
    show();
    onmouseenter?.(event);
  }}
  onmouseleave={(event) => {
    hide();
    onmouseleave?.(event);
  }}
  onfocusin={(event) => {
    show();
    onfocusin?.(event);
  }}
  onfocusout={(event) => {
    hide();
    onfocusout?.(event);
  }}
  onkeydown={(event) => {
    onKeydown(event);
    onkeydown?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
