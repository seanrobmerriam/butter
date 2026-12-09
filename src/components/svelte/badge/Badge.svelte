<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type BadgeVariant =
    | "default"
    | "secondary"
    | "destructive"
    | "outline"
    | "success"
    | "warning"
    | "info";

  export interface BadgeProps {
    variant?: BadgeVariant;
    /** Renders the badge as a link. */
    href?: string;
  }

  const baseStyles = [
    "inline-flex items-center gap-1 rounded-sm px-2.5 py-0.5 text-xs font-medium transition-colors",
    "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    "[&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
    "[&>[data-icon=inline-start]]:order-first [&>[data-icon=inline-end]]:order-last",
  ].join(" ");
  const variantStyles: Record<BadgeVariant, string> = {
    default: "bg-primary text-primary-foreground hover:bg-primary/80",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    destructive: "bg-destructive/10 text-destructive-foreground hover:bg-destructive/20",
    outline:
      "border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
    success: "bg-success/10 text-success-foreground hover:bg-success/20",
    warning: "bg-warning/10 text-warning-foreground hover:bg-warning/20",
    info: "bg-info/10 text-info-foreground hover:bg-info/20",
  };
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
    | "variant"
    | "href"
    | "children"
    | "class"
    | "style"
    | "ref"
    | keyof DOMAttributes<HTMLElementTagNameMap["a" | "div"]>
  > &
    Omit<DOMAttributes<HTMLElementTagNameMap["a" | "div"]>, "children"> &
    BadgeProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a" | "div"] | null;
    };

  let {
    variant = "default",
    href,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<svelte:element
  this={href ? "a" : "div"}
  href={(href ? "a" : "div") === "a" ? href : undefined}
  class={[baseStyles, variantStyles[variant], className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</svelte:element>
