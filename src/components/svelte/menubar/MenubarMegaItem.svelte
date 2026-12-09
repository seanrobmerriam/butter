<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { clickTarget } from "../lib/dom";

  export interface MenubarMegaItemProps {
    title: string;
    description?: string;
    /** Links the item, unless it's disabled. */
    href?: string;
    disabled?: boolean;
    variant?: "default" | "simple";
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type {
    ClassValue,
    DOMAttributes,
    HTMLAnchorAttributes,
    SvelteHTMLElements,
  } from "svelte/elements";

  type Props = Omit<
    HTMLAnchorAttributes & SvelteHTMLElements["div"],
    | "title"
    | "description"
    | "href"
    | "disabled"
    | "variant"
    | "children"
    | "leftIcon"
    | "class"
    | "style"
    | "ref"
    | keyof DOMAttributes<HTMLElementTagNameMap["a" | "div"]>
  > &
    Omit<DOMAttributes<HTMLElementTagNameMap["a" | "div"]>, "children"> &
    MenubarMegaItemProps & {
      children?: Snippet;
      leftIcon?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a" | "div"] | null;
    };

  let {
    title,
    description,
    href,
    disabled = false,
    variant = "default",
    children,
    leftIcon,
    class: className,
    style,
    ref = $bindable(null),
    onkeydown,
    ...attributes
  }: Props = $props();
</script>

<svelte:element
  this={href && !disabled ? "a" : "div"}
  href={(href && !disabled ? "a" : "div") === "a" ? href && !disabled ? href : undefined : undefined}
  role="menuitem"
  tabindex="-1"
  data-menu-item="true"
  data-menu-mega-item="true"
  data-disabled={disabled ? "" : undefined}
  class={[variant === "simple"
    ? "flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-left outline-none transition-colors"
    : "flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-left outline-none transition-colors", "focus:bg-accent focus:text-accent-foreground hover:bg-accent/50", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "[&_svg]:pointer-events-none [&_svg]:shrink-0", className]}
  onkeydown={((event) => {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
    if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
    onkeydown?.(event);
  }) satisfies Props["onkeydown"]}
  {style}
  bind:this={ref}
  {...attributes}
>{#if leftIcon}<span
  class={["inline-flex items-center justify-center text-foreground size-4 [&_svg]:size-4", variant === "simple" ? null : "mb-1"]}
>{@render leftIcon?.()}</span>{/if}<span
  class={["min-w-0", variant === "simple" ? "flex-1" : null]}
><span class="block font-medium leading-none text-sm">{title}</span>{#if description}<span
  class="mt-1 block text-sm leading-[1.45] text-muted-foreground"
>{description}</span>{/if}</span>{@render children?.()}</svelte:element>
