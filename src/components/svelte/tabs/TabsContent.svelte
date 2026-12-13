<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { TabsContext } from "./Tabs.svelte";
  import { tabId } from "./url";

  export interface TabsContentProps {
    value: string;
  }
</script>

<script lang="ts">
  import { TabsContextKey, TabsValueKey } from "./Tabs.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "value" | "children" | "class" | "style" | "ref"> &
    TabsContentProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    value,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const none = $derived("");
  const selected = hasContext(TabsValueKey)
    ? getContext<(typeof TabsValueKey)["__value"]>(TabsValueKey)
    : refObject(() => none);
  const alone = $derived.by((): TabsContext | undefined => undefined);
  const tabs = hasContext(TabsContextKey)
    ? getContext<(typeof TabsContextKey)["__value"]>(TabsContextKey)
    : refObject(() => alone);
  const active = $derived(selected.value === value);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  role="tabpanel"
  id={tabs.value ? tabId(tabs.value.idBase, "panel", value) : undefined}
  aria-labelledby={tabs.value ? tabId(tabs.value.idBase, "trigger", value) : undefined}
  tabindex="0"
  data-tabs-content="true"
  data-value={value}
  data-state={active ? "active" : "inactive"}
  class={["mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", active ? null : "hidden", className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
