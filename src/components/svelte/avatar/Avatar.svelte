<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type AvatarSize = "sm" | "default" | "lg";

  export interface AvatarProps {
    size?: AvatarSize;
  }

  const sizeStyles: Record<AvatarSize, string> = {
    sm: "size-8",
    default: "size-10",
    lg: "size-12",
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["span"], "size" | "children" | "class" | "style" | "ref"> &
    AvatarProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["span"] | null;
    };

  let {
    size = "default",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<span
  class={["relative flex shrink-0 overflow-hidden rounded-full", sizeStyles[size], className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</span>
