<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type AvatarGroupSize = "sm" | "default" | "lg";

  export interface AvatarGroupProps {
    /** Shows at most this many avatars (1 to 12), then a "+N" for the rest. */
    max?: number;
    size?: AvatarGroupSize;
  }

  const overflowSizes: Record<AvatarGroupSize, string> = {
    sm: "size-8 text-xs",
    default: "size-10 text-sm",
    lg: "size-12 text-base",
  };
</script>

<script lang="ts">
  import { type Snippet, onMount } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";
  import "./AvatarGroup.uf.tsx.css";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "max" | "size" | "children" | "class" | "style" | "ref"
  > &
    AvatarGroupProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    max,
    size = "default",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let count = $state(0);
  const overflow = $derived(max !== undefined && max > 0 ? Math.max(0, count - max) : 0);

  onMount(() => {
    const avatars = root?.querySelectorAll(":scope > :not([data-avatar-overflow])");
    count = avatars?.length ?? 0;
  });
</script>

<div
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  class={["flex -space-x-3", className]}
  data-avatar-group="true"
  data-max={max}
  data-size={size}
  {style}
  data-uf-ca572059=""
  {...attributes}
>{@render children?.()}{#if overflow > 0}<span
  data-avatar-overflow="true"
  class={["relative flex shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted text-muted-foreground font-medium", overflowSizes[size]]}
  data-uf-ca572059=""
>+{overflow}</span>{/if}</div>
