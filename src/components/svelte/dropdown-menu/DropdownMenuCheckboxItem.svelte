<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { indicatorItemBase } from "../lib/menu-styles";

  export interface DropdownMenuCheckboxItemProps {
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLButtonAttributes,
    "disabled" | "checked" | "children" | "class" | "style" | "ref"
  > &
    DropdownMenuCheckboxItemProps & {
      checked?: boolean;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    disabled = false,
    checked = $bindable(false),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();
</script>

<button
  type="button"
  role="menuitemcheckbox"
  aria-checked={checked ? "true" : "false"}
  {disabled}
  tabindex="-1"
  data-menu-item="true"
  data-menu-checkbox-item="true"
  data-checked={checked ? "true" : "false"}
  data-disabled={disabled ? "" : undefined}
  class={[indicatorItemBase, className]}
  onclick={(event) => {
    checked = !checked;
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
><span
  class="absolute left-2 flex size-3.5 items-center justify-center"
>{#if checked}<svg
  class="size-4"
  aria-hidden="true"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
><polyline points="20 6 9 17 4 12" /></svg>{/if}</span>{@render children?.()}</button>
