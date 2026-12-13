<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface NavigationMenuLinkProps {
    href: string;
    /** Top-level style matching NavigationMenuTrigger, for items without a panel */
    variant?: "default" | "trigger";
    active?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLAnchorAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLAnchorAttributes,
    "href" | "variant" | "active" | "children" | "class" | "style" | "ref"
  > &
    NavigationMenuLinkProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a"] | null;
    };

  let {
    href,
    variant = "default",
    active = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<a
  {href}
  class={[variant === "trigger"
    ? "inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    : "block select-none rounded-md p-3 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground", active ? "bg-accent/50" : null, className]}
  data-navigation-menu-link="true"
  aria-current={active ? "page" : undefined}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</a>
