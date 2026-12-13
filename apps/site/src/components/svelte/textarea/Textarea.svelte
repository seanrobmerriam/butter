<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface TextareaProps {
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    invalid?: boolean;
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
    | "invalid"
    | "name"
    | "rows"
    | "value"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    TextareaProps & {
      value?: string;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["textarea"] | null;
    };

  let {
    placeholder,
    disabled = false,
    required = false,
    invalid = false,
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
  class={["flex min-h-[80px] w-full rounded-lg border bg-background px-3 py-2 text-sm", "ring-offset-background placeholder:text-muted-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2", "disabled:cursor-not-allowed disabled:opacity-50", invalid ? "border-destructive focus-visible:ring-destructive" : "border-input focus-visible:ring-ring", "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive", className]}
  {placeholder}
  {disabled}
  {required}
  aria-invalid={invalid ? "true" : undefined}
  {name}
  {rows}
  bind:value
  {style}
  bind:this={ref}
  {...attributes}
></textarea>
