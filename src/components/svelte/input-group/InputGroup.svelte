<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type InputGroupLayout = "inline" | "block";

  export interface InputGroupProps {
    /** `inline` lays the parts out in a row (for InputGroupInput), `block` in a column (for InputGroupTextarea). */
    layout?: InputGroupLayout;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";
  import "./InputGroup.uf.tsx.css";

  type Props = Omit<SvelteHTMLElements["div"], "layout" | "children" | "class" | "style" | "ref"> &
    InputGroupProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    layout = "inline",
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div
  class={["relative flex min-w-0 rounded-md border border-input bg-background", layout === "inline" ? "flex-row items-stretch" : "flex-col", className]}
  data-input-group="true"
  data-layout={layout}
  {style}
  data-uf-7301953d=""
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
