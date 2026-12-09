<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { indicatorItemBase } from "../lib/menu-styles";

  export interface DropdownMenuRadioItemProps {
    value: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import { DropdownMenuRadioValueKey } from "./DropdownMenuRadioGroup.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLButtonAttributes,
    "value" | "disabled" | "children" | "class" | "style" | "ref"
  > &
    DropdownMenuRadioItemProps & {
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
  const selected = hasContext(DropdownMenuRadioValueKey)
    ? getContext<(typeof DropdownMenuRadioValueKey)["__value"]>(DropdownMenuRadioValueKey)
    : refObject(() => none);
  const checked = $derived(selected.value === value);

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
  role="menuitemradio"
  aria-checked={checked ? "true" : "false"}
  {disabled}
  tabindex="-1"
  data-menu-item="true"
  data-menu-radio-item="true"
  data-value={value}
  data-checked={checked ? "true" : "false"}
  data-disabled={disabled ? "" : undefined}
  class={[indicatorItemBase, className]}
  {style}
  bind:this={ref}
  {...attributes}
><span
  class="absolute left-2 flex size-3.5 items-center justify-center"
>{#if checked}<svg
  class="size-2 fill-current"
  aria-hidden="true"
  viewBox="0 0 24 24"
><circle cx="12" cy="12" r="10" /></svg>{/if}</span>{@render children?.()}</button>
