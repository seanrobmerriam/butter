<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownTarget } from "../lib/dom";
  import { readSearchParam, writeSearchParam } from "./url";

  export type TabsOrientation = "horizontal" | "vertical";

  export interface TabsContext {
    /** Prefix of the trigger and panel ids, which add the tab's value. */
    idBase: string;
    orientation: TabsOrientation;
  }

  export interface TabsProps {
    /** The tab selected at first, when `v-model:value` isn't bound. */
    defaultValue?: string;
    orientation?: TabsOrientation;
    /**
     * Sync the active tab with a URL search param of this name, so the
     * selected tab survives reloads and can be shared as a link.
     */
    syncKey?: string;
  }

  const scope = "[data-tabs]";

  export const TabsValueKey = Symbol("astroaccess.tabs.value") as symbol & {
    readonly __value: { readonly value: string };
  };
  export const TabsContextKey = Symbol("astroaccess.tabs.context") as symbol & {
    readonly __value: { readonly value: TabsContext | undefined };
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "defaultValue" | "orientation" | "syncKey" | "value" | "children" | "class" | "style" | "ref"
  > &
    TabsProps & {
      value?: string;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    defaultValue = "",
    orientation = "horizontal",
    syncKey,
    value = $bindable(),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();

  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const selected = $derived(value ?? defaultValue);

  setContext(
    TabsValueKey,
    refObject(() => selected),
  );

  const context = $derived.by((): TabsContext | undefined => ({ idBase: id, orientation }));

  setContext(
    TabsContextKey,
    refObject(() => context),
  );

  onMount(() => {
    const fromUrl = syncKey ? readSearchParam(syncKey) : null;
    if (fromUrl) value = fromUrl;
  });

  let previousSelected = untrack(() => selected);
  $effect.pre(() => {
    const next = selected;
    if (Object.is(next, previousSelected)) return;
    previousSelected = next;
    untrack(() => {
      if (syncKey) writeSearchParam(syncKey, next);
    });
  });

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-tabs-trigger]", scope);
    const next = trigger?.dataset["value"];
    if (next !== undefined && !trigger?.hasAttribute("disabled")) value = next;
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
  role="presentation"
  class={["w-full", orientation === "vertical" ? "grid grid-cols-1 lg:grid-cols-2 gap-4" : null, className]}
  data-tabs="true"
  data-orientation={orientation}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
