<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface AvatarImageProps {
    src: string;
    alt: string;
  }
</script>

<script lang="ts">
  import type { ClassValue, HTMLImgAttributes } from "svelte/elements";

  type Props = Omit<HTMLImgAttributes, "src" | "alt" | "children" | "class" | "style" | "ref"> &
    AvatarImageProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["img"] | null;
    };

  let {
    src,
    alt,
    class: className,
    style,
    ref = $bindable(null),
    onerror,
    ...attributes
  }: Props = $props();

  let failed = $state(false);
</script>

<img
  {src}
  {alt}
  class={["absolute inset-0 aspect-square h-full w-full object-cover z-10", failed ? "hidden" : null, className]}
  onerror={(event) => {
    failed = true;
    onerror?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
/>
