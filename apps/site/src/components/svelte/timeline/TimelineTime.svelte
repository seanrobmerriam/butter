<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface TimelineTimeProps {
    datetime?: string;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLTimeAttributes } from "svelte/elements";

  type Props = Omit<HTMLTimeAttributes, "datetime" | "children" | "class" | "style" | "ref"> &
    TimelineTimeProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["time"] | null;
    };

  let {
    datetime,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<time
  class={["text-xs text-muted-foreground", className]}
  {datetime}
  data-timeline-time="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</time>
