<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type PaginationLinkSize = "sm" | "default" | "lg";

  export interface PaginationLinkProps {
    /** Renders an anchor when set, a button otherwise (matches Button). */
    href?: string;
    isActive?: boolean;
    size?: PaginationLinkSize;
    /** Square link sized for a single icon or page number (matches Button's iconOnly). */
    iconOnly?: boolean;
  }

  const sizeStyles: Record<PaginationLinkSize, string> = {
    sm: "h-8 px-3 text-xs",
    default: "h-9 px-4 py-2",
    lg: "h-10 px-8",
  };
  const iconOnlySizeStyles: Record<PaginationLinkSize, string> = {
    sm: "size-8 text-xs",
    default: "size-9",
    lg: "size-10",
  };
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
    | "size"
    | "iconOnly"
    | "children"
    | "class"
    | "style"
    | "ref"
    | keyof DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
  > &
    Omit<DOMAttributes<HTMLElementTagNameMap["a" | "button"]>, "children"> &
    PaginationLinkProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a" | "button"] | null;
    };

  let {
    href,
    isActive = false,
    size = "default",
    iconOnly = true,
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
  aria-current={isActive ? "page" : undefined}
  class={["inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium cursor-pointer", "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", "disabled:pointer-events-none disabled:opacity-50", isActive
    ? "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
    : "hover:bg-accent hover:text-accent-foreground", iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size], className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</svelte:element>
