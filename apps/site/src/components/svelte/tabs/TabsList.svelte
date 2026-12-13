<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { type TabsContext, TabsContextKey } from "./Tabs.svelte";
  import { moveTabFocus } from "./keys";
  import { type Snippet, getContext, hasContext } from "svelte";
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
    onkeydown,
    ...attributes
  }: Props = $props();

  const alone = $derived.by((): TabsContext | undefined => undefined);
  const tabs = hasContext(TabsContextKey)
    ? getContext<(typeof TabsContextKey)["__value"]>(TabsContextKey)
    : refObject(() => alone);
  const vertical = $derived(tabs.value?.orientation === "vertical");

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  role="tablist"
  tabindex="-1"
  aria-orientation={vertical ? "vertical" : "horizontal"}
  class={["relative flex rounded-lg bg-muted p-1 text-muted-foreground gap-1", vertical ? "flex-col h-auto w-full" : "w-fit h-10 items-center justify-center", className]}
  data-tabs-list="true"
  data-orientation={tabs.value?.orientation}
  onkeydown={(event) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) event.preventDefault();
    moveTabFocus(event.currentTarget, event.key);
    onkeydown?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
