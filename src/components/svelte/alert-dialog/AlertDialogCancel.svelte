<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { buttonClasses } from "../button/styles";

  export interface AlertDialogCancelProps {
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<HTMLButtonAttributes, "disabled" | "children" | "class" | "style" | "ref"> &
    AlertDialogCancelProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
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
  class={[buttonClasses("outline", "sm"), className]}
  {disabled}
  data-alert-dialog-cancel="true"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</button>
