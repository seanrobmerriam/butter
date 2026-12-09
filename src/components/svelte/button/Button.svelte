<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { type ButtonSize, type ButtonVariant, buttonClasses } from "./styles";

  export interface ButtonProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    iconOnly?: boolean;
    pill?: boolean;
    href?: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type {
    ClassValue,
    DOMAttributes,
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from "svelte/elements";

  type Props = Omit<
    HTMLAnchorAttributes & HTMLButtonAttributes,
    | "variant"
    | "size"
    | "iconOnly"
    | "pill"
    | "href"
    | "disabled"
    | "children"
    | "leftIcon"
    | "rightIcon"
    | "class"
    | "style"
    | "ref"
    | keyof DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
  > &
    Omit<DOMAttributes<HTMLElementTagNameMap["a" | "button"]>, "children"> &
    ButtonProps & {
      children?: Snippet;
      leftIcon?: Snippet;
      rightIcon?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a" | "button"] | null;
    };

  let {
    variant = "default",
    size = "default",
    iconOnly = false,
    pill = false,
    href,
    disabled = false,
    children,
    leftIcon,
    rightIcon,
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
  disabled={(href ? "a" : "button") === "button" ? href ? undefined : disabled : undefined}
  class={[buttonClasses(variant, size, iconOnly, pill), className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render leftIcon?.()}{@render children?.()}{@render rightIcon?.()}</svelte:element>
