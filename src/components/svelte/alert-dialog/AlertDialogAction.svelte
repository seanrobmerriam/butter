<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { buttonClasses } from "../button/styles";

  export interface AlertDialogActionProps {
    variant?: "default" | "destructive";
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLButtonAttributes,
    "variant" | "disabled" | "children" | "class" | "style" | "ref"
  > &
    AlertDialogActionProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    variant = "default",
    disabled = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<button
  type="button"
  class={[buttonClasses(variant, "sm"), className]}
  {disabled}
  data-alert-dialog-action="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</button>
