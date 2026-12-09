<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { itemBase, subTriggerOpen } from "../lib/menu-styles";

  export interface DropdownMenuSubTriggerProps {
    disabled?: boolean;
    /** Indents the item to line up with checkbox and radio items. */
    inset?: boolean;
  }
</script>

<script lang="ts">
  import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLButtonAttributes,
    "disabled" | "inset" | "children" | "class" | "style" | "ref"
  > &
    DropdownMenuSubTriggerProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    disabled = false,
    inset = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const closed = $derived(false);
  const open = hasContext(DropdownMenuSubOpenKey)
    ? getContext<(typeof DropdownMenuSubOpenKey)["__value"]>(DropdownMenuSubOpenKey)
    : refObject(() => closed);
  const contentId = getContext<(typeof DropdownMenuSubContentIdKey)["__value"] | undefined>(
    DropdownMenuSubContentIdKey,
  );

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
  role="menuitem"
  {disabled}
  tabindex="-1"
  aria-haspopup="menu"
  aria-expanded={open.value ? "true" : "false"}
  aria-controls={contentId}
  data-menu-item="true"
  data-menu-sub-trigger="true"
  data-state={open.value ? "open" : "closed"}
  data-disabled={disabled ? "" : undefined}
  class={[itemBase, subTriggerOpen, inset ? "pl-8" : null, className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}<svg
  class="ml-auto size-4"
  aria-hidden="true"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
><polyline points="9 18 15 12 9 6" /></svg></button>
