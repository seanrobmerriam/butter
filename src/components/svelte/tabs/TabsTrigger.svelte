<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { TabsContext } from "./Tabs.svelte";
  import { tabId } from "./url";

  export interface TabsTriggerProps {
    value: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import { TabsContextKey, TabsValueKey } from "./Tabs.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLButtonAttributes,
    "value" | "disabled" | "children" | "class" | "style" | "ref"
  > &
    TabsTriggerProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    value,
    disabled = false,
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

<button
  type="button"
  role="tab"
  id={tabs.value ? tabId(tabs.value.idBase, "trigger", value) : undefined}
  aria-controls={tabs.value ? tabId(tabs.value.idBase, "panel", value) : undefined}
  aria-selected={active ? "true" : "false"}
  tabindex={active ? 0 : -1}
  {disabled}
  data-tabs-trigger="true"
  data-value={value}
  data-state={active ? "active" : "inactive"}
  data-orientation={tabs.value?.orientation}
  class={["relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5", "text-sm font-medium text-muted-foreground ring-offset-background transition-all", "hover:text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", "disabled:pointer-events-none disabled:opacity-50", "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm", tabs.value?.orientation === "vertical" ? "w-full justify-start" : null, className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</button>
