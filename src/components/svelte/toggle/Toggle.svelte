<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import {
    type ToggleSize,
    type ToggleVariant,
    toggleBase,
    toggleSizes,
    toggleVariants,
  } from "./styles";

  export interface ToggleProps {
    variant?: ToggleVariant;
    size?: ToggleSize;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLButtonAttributes,
    "variant" | "size" | "disabled" | "pressed" | "children" | "class" | "style" | "ref"
  > &
    ToggleProps & {
      pressed?: boolean;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    variant = "default",
    size = "default",
    disabled = false,
    pressed = $bindable(false),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();
</script>

<button
  type="button"
  data-toggle="true"
  data-state={pressed ? "on" : "off"}
  aria-pressed={pressed ? "true" : "false"}
  {disabled}
  class={[toggleBase, toggleVariants[variant], toggleSizes[size], "rounded-md", className]}
  onclick={(event) => {
    pressed = !pressed;
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</button>
