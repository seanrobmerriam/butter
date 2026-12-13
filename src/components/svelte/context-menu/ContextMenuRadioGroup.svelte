<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownTarget } from "../lib/dom";

  export interface ContextMenuRadioGroupProps {
    /** The item selected at first, when `v-model:value` isn't bound. */
    defaultValue?: string;
  }

  export const ContextMenuRadioValueKey = Symbol(
    "astroaccess.context-menu.radio-value",
  ) as symbol & { readonly __value: { readonly value: string } };
</script>

<script lang="ts">
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "defaultValue" | "value" | "children" | "class" | "style" | "ref"
  > &
    ContextMenuRadioGroupProps & {
      value?: string;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    defaultValue = "",
    value = $bindable(),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();

  const selected = $derived(value ?? defaultValue);

  setContext(
    ContextMenuRadioValueKey,
    refObject(() => selected),
  );

  function onClick(event: MouseEvent) {
    const item = ownTarget(
      event.target,
      event.currentTarget,
      "[data-menu-radio-item]",
      "[data-menu-radio-group]",
    );
    const next = item?.dataset["value"];
    if (next !== undefined && !item?.hasAttribute("data-disabled")) value = next;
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
  class={["contents", className]}
  data-menu-radio-group="true"
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>
  <div role="group">{@render children?.()}</div>
</div>
