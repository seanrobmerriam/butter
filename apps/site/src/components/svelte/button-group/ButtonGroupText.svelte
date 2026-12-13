<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type ButtonGroupTextSize = "xs" | "sm" | "default" | "lg" | "xl";

  export interface ButtonGroupTextProps {
    size?: ButtonGroupTextSize;
  }

  const sizeStyles: Record<ButtonGroupTextSize, string> = {
    xs: "h-7 px-2.5 text-xs",
    sm: "h-8 px-3 text-xs",
    default: "h-9 px-3 text-sm",
    lg: "h-10 px-4 text-base",
    xl: "h-11 px-5 text-lg",
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["span"], "size" | "children" | "class" | "style" | "ref"> &
    ButtonGroupTextProps & {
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
  class={["inline-flex items-center justify-center font-medium text-muted-foreground bg-background border border-input rounded-md", sizeStyles[size], className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</span>
