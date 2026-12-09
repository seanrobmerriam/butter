<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface InputGroupTextareaProps {
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    rows?: number;
  }
</script>

<script lang="ts">
  import type { ClassValue, HTMLTextareaAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLTextareaAttributes,
    | "placeholder"
    | "disabled"
    | "required"
    | "name"
    | "rows"
    | "value"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    InputGroupTextareaProps & {
      value?: string;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["textarea"] | null;
    };

  let {
    placeholder,
    disabled = false,
    required = false,
    name,
    rows = 4,
    value = $bindable(""),
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<textarea
  class={["flex-1 min-w-0 w-full px-3 py-2 text-sm bg-transparent resize-none placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50", className]}
  {placeholder}
  {disabled}
  {required}
  {name}
  {rows}
  data-slot="input-group-control"
  bind:value
  {style}
  bind:this={ref}
  {...attributes}
></textarea>
