<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { destructiveItem, itemBase } from "../lib/menu-styles";

  export interface DropdownMenuItemProps {
    /** Renders the item as a link. */
    href?: string;
    disabled?: boolean;
    destructive?: boolean;
    /** Indents the item to line up with checkbox and radio items. */
    inset?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type {
    ClassValue,
    DOMAttributes,
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from "svelte/elements";

  type Props = Omit<
    HTMLAnchorAttributes & HTMLButtonAttributes,
    | "href"
    | "disabled"
    | "destructive"
    | "inset"
    | "children"
    | "class"
    | "style"
    | "ref"
    | keyof DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
  > &
    Omit<DOMAttributes<HTMLElementTagNameMap["a" | "button"]>, "children"> &
    DropdownMenuItemProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a" | "button"] | null;
    };

  let {
    href,
    disabled = false,
    destructive = false,
    inset = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<svelte:element
  this={href ? "a" : "button"}
  href={(href ? "a" : "button") === "a" ? href : undefined}
  type={href ? undefined : "button"}
  disabled={(href ? "a" : "button") === "button" ? href ? undefined : disabled : undefined}
  aria-disabled={href && disabled ? "true" : undefined}
  role="menuitem"
  tabindex="-1"
  data-menu-item="true"
  data-disabled={disabled ? "" : undefined}
  class={[itemBase, destructive ? destructiveItem : null, inset ? "pl-8" : null, className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</svelte:element>
