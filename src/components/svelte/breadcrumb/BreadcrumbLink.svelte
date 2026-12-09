<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface BreadcrumbLinkProps {
    href: string;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLAnchorAttributes } from "svelte/elements";

  type Props = Omit<HTMLAnchorAttributes, "href" | "children" | "class" | "style" | "ref"> &
    BreadcrumbLinkProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a"] | null;
    };

  let {
    href,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<a
  {href}
  class={["transition-colors hover:text-foreground", className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</a>
