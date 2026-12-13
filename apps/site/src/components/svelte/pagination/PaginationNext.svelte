<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ArrowRight01Icon } from "../icon/icons";

  export interface PaginationNextProps {
    /** Renders an anchor when set, a button otherwise (matches Button). */
    href?: string;
  }
</script>

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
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
    | "children"
    | "class"
    | "style"
    | "ref"
    | keyof DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
  > &
    Omit<DOMAttributes<HTMLElementTagNameMap["a" | "button"]>, "children"> &
    PaginationNextProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a" | "button"] | null;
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

<svelte:element
  this={href ? "a" : "button"}
  href={(href ? "a" : "button") === "a" ? href : undefined}
  type={href ? undefined : "button"}
  aria-label="Go to next page"
  class={["inline-flex items-center justify-center gap-1 pl-4 pr-2.5 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground", className]}
  {style}
  bind:this={ref}
  {...attributes}
>
  <span>
    {#if children}{@render children()}{:else}Next{/if}
  </span
  ><HugeIcon icon={ArrowRight01Icon} class="size-4" />
</svelte:element>
