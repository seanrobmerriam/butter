<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface SidebarMenuButtonProps {
    /** Renders the button as a link. */
    href?: string;
    isActive?: boolean;
    type?: "button" | "submit" | "reset";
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
    | "isActive"
    | "type"
    | "children"
    | "class"
    | "style"
    | "ref"
    | keyof DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
  > &
    Omit<DOMAttributes<HTMLElementTagNameMap["a" | "button"]>, "children"> &
    SidebarMenuButtonProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a" | "button"] | null;
    };

  let {
    href,
    isActive = false,
    type = "button",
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
  type={href ? undefined : type}
  class={["flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium outline-none transition-colors", "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground", "focus-visible:ring-2 focus-visible:ring-sidebar-ring", isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : null, "[&_svg]:size-4 [&_svg]:shrink-0", className]}
  data-sidebar-menu-button="true"
  data-active={isActive ? "true" : undefined}
  aria-current={isActive && href ? "page" : undefined}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</svelte:element>
