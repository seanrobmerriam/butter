<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface MarqueeProps {
    /** Seconds for one full loop. Lower is faster. */
    duration?: number;
    direction?: "left" | "right";
    pauseOnHover?: boolean;
    /** Fade the edges out with a mask. */
    fade?: boolean;
    /** Gap between items in px. */
    gap?: number;
  }
</script>

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";
  import "./Marquee.uf.tsx.css";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "duration"
    | "direction"
    | "pauseOnHover"
    | "fade"
    | "gap"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    MarqueeProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    duration = 30,
    direction = "left",
    pauseOnHover = true,
    fade = true,
    gap = 32,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["marquee relative flex overflow-hidden", className]}
  data-direction={direction}
  data-pause-on-hover={pauseOnHover ? "true" : undefined}
  data-fade={fade ? "true" : undefined}
  style={mergeStyle({ "--marquee-duration": `${duration}s`, "--marquee-gap": `${gap}px` }, style)}
  data-uf-59a45173=""
  bind:this={ref}
  {...attributes}
>
  <div class="track flex shrink-0 items-center" data-uf-59a45173="">
    <div class="group flex shrink-0 items-center" data-uf-59a45173="">{@render children?.()}</div
    ><div
      class="group flex shrink-0 items-center"
      aria-hidden="true"
      data-uf-59a45173=""
    >{@render children?.()}</div>
  </div>
</div>
