<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export const TooltipOpenKey = Symbol("astroaccess.tooltip.open") as symbol & {
    readonly __value: { readonly value: boolean };
  };
  export const TooltipContentIdKey = Symbol("astroaccess.tooltip.content-id") as symbol & {
    readonly __value: string;
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext } from "svelte";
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
    TooltipOpenKey,
    refObject(() => isOpen),
  );

  setContext(TooltipContentIdKey, `${id}-content`);

  function clearTimer() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  }

  function show() {
    clearTimer();
    timer = setTimeout(() => {
      open = true;
    }, 0);
  }

  function hide() {
    clearTimer();
    timer = setTimeout(() => {
      open = false;
    }, 0);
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
  data-tooltip="true"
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
