<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { Loading03Icon } from "../icon/icons";

  export type SpinnerSize = "sm" | "default" | "lg";

  export interface SpinnerProps {
    size?: SpinnerSize;
    /** Accessible loading announcement for screen readers */
    label?: string;
    color?: string;
  }

  const sizeStyles: Record<SpinnerSize, string> = { sm: "size-4", default: "size-6", lg: "size-8" };
</script>

<script lang="ts">
  import { scopeAttributes } from "../_unframework/scopeAttributes";
  import HugeIcon from "../icon/HugeIcon.svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["svg"],
    "size" | "label" | "color" | "children" | "class" | "style" | "ref"
  > &
    SpinnerProps & { class?: ClassValue; style?: string; ref?: SVGElementTagNameMap["svg"] | null };

  let {
    size = "default",
    label = "Loading",
    color,
    class: className,
    style,
    ref = $bindable(null),
    ...rest
  }: Props = $props();

  /** What the consumer passes, but the scope attributes the root keeps. */
  function restAttributes(props: object): Record<string, unknown> {
    return Object.fromEntries(
      Object.entries(props).filter(([name]) => !name.startsWith("data-uf-")),
    );
  }
</script>

<span role="status" class={["contents", className]} {style} {...scopeAttributes(rest)}>
  <HugeIcon
    icon={Loading03Icon}
    {color}
    class={["animate-spin text-muted-foreground", sizeStyles[size]]}
    bind:ref
    {...restAttributes(rest)}
  /><span class="sr-only">{label}</span>
</span>
